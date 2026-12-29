"""The site in the engines of Firefox and of Safari: pages, figures, benches, forge, narrow screen and use without
a network. python3 tests/browser/engines.py firefox, or webkit.

It is not among the suites of check.py, because it needs Selenium (python3 -m pip install selenium) and
- for Firefox, geckodriver; FIREFOX and GECKODRIVER select the executables;
- for WebKit, the package webkit2gtk-driver of Debian and Ubuntu, and a screen: xvfb-run -a makes one."""

import argparse
import os
import shutil
import tempfile
import time
from contextlib import contextmanager, suppress
from pathlib import Path

from figures import FAULTS
from selenium import webdriver
from selenium.common.exceptions import StaleElementReferenceException
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import Select, WebDriverWait
from served import CHAPTERS, PAGES, Quiet, report, serve

# What goes wrong in a page, from its first instant.
WATCH = """() => {
  const wrong = window.__wrong = [];
  addEventListener('error', e => wrong.push(e.message || 'non caricato: ' + (e.target.src || e.target.href)), true);
  addEventListener('unhandledrejection', e => wrong.push(String(e.reason)));
  document.addEventListener('securitypolicyviolation', e => wrong.push('CSP: ' + e.violatedDirective + ' ' + e.blockedURI));
  for (const kind of ['error', 'warn']) {
    const old = console[kind];
    console[kind] = (...words) => { wrong.push(words.join(' ')); old(...words); };
  }
}"""
# Scrolls to the end, so that every figure and every bench is prepared.
WALK = """const done = arguments[0];
(async () => {
  for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
    scrollTo(0, y);
    for (let k = 0; k < 2; k++) await new Promise(requestAnimationFrame);
    await new Promise(yes => setTimeout(yes, 10));
  }
  while (document.querySelector('.bench .still')) await new Promise(yes => setTimeout(yes, 50));
  done();
})();"""
# Goes through the moments of every figure, forwards and backwards, and gives what is wrong in them.
MOMENTS = """const done = arguments[0], faults = FAULTS;
(async () => {
  const wrong = [];
  let steps = 0;
  const figures = [...document.querySelectorAll('article .figure')];
  for (const [i, figure] of figures.entries()) {
    const count = figure.querySelector('.count');
    const total = count ? Number(count.textContent.split('/')[1]) : 1;
    const [, back, next] = figure.querySelectorAll('.tools button');
    for (let m = 1; m <= total; m++) {
      steps++;
      if (count && count.textContent !== `${m} / ${total}`) wrong.push([i, m, count.textContent]);
      wrong.push(...faults(figure).map(text => [i, m, text]));
      if (m < total) next.click();
      await new Promise(requestAnimationFrame);
    }
    for (let m = 1; m < total; m++) back.click();
  }
  for (const cover of document.querySelectorAll('.cover')) wrong.push(...faults(cover));
  done([figures.length, steps, wrong]);
})();""".replace('FAULTS', FAULTS)
SLIDERS = '.bench input[type=range]'
TABS = '.bench [role=tab]'
NUMBERS = "return [...document.querySelectorAll('.bench .results')].map(r => r.innerText)"


class Watched(Quiet):
    """The pages with WATCH before everything else, for an engine that cannot be asked to run it by itself."""

    def do_GET(self):
        file = Path(self.translate_path(self.path))
        file = file / 'index.html' if file.is_dir() else file
        if self.path == '/watch.js':
            self.answer('text/javascript', f'({WATCH})();')
        elif file.suffix == '.html' and file.is_file():
            self.answer(
                'text/html', file.read_text().replace('<head>', '<head><script src="/watch.js"></script>', 1)
            )
        else:
            super().do_GET()

    def answer(self, kind, text):
        body = text.encode()
        self.send_response(200)
        self.send_header('Content-Type', f'{kind}; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)


@contextmanager
def firefox(width=1440, height=900):
    options = webdriver.FirefoxOptions()
    options.add_argument('-headless')
    options.add_argument(f'--width={width}')
    options.add_argument(f'--height={height}')
    options.accept_insecure_certs = True
    options.web_socket_url = True
    options.set_preference('intl.accept_languages', 'it-IT')
    options.set_preference('ui.prefersReducedMotion', 1)
    if found := os.environ.get('FIREFOX') or shutil.which('firefox'):
        options.binary_location = found
    service = webdriver.FirefoxService(
        executable_path=os.environ.get('GECKODRIVER') or shutil.which('geckodriver')
    )
    driver = webdriver.Firefox(options=options, service=service)
    try:
        driver.set_script_timeout(120)
        driver.script.pin(WATCH)
        yield driver
    finally:
        driver.quit()


@contextmanager
def webkit(width=1440, height=900):
    options = webdriver.WebKitGTKOptions()
    options.binary_location = str(next(Path('/usr/lib').glob('*/webkit2gtk-4.*/MiniBrowser')))
    options.add_argument('--automation')
    options.accept_insecure_certs = True
    with tempfile.TemporaryDirectory() as config:
        (Path(config) / 'gtk-3.0').mkdir()
        (Path(config) / 'gtk-3.0/settings.ini').write_text('[Settings]\ngtk-enable-animations=0\n')
        environment = {**os.environ, 'XDG_CONFIG_HOME': config, 'LANGUAGE': 'it'}
        service = webdriver.WebKitGTKService(executable_path=shutil.which('WebKitWebDriver'), env=environment)
        driver = webdriver.WebKitGTK(options=options, service=service)
        try:
            driver.set_script_timeout(120)
            driver.set_window_size(width, height)
            yield driver
        finally:
            driver.quit()


# How each engine is opened, and what serves the pages to it.
ENGINES = {'firefox': (firefox, Quiet), 'webkit': (webkit, Watched)}


def until(driver, script, seconds=20):
    return WebDriverWait(driver, seconds, 0.1).until(lambda d: d.execute_script('return ' + script))


def ready(driver, address):
    driver.get(address)
    until(driver, "document.documentElement.dataset.ready === 'true'")


def clean(driver, where):
    assert (wrong := driver.execute_script('return window.__wrong ?? []')) == [], (where, wrong)


def touch(driver, selector, i, action):
    """Acts on the i-th part with this selector. A bench may draw it again meanwhile, and it is looked for anew."""
    for _ in range(20):
        with suppress(StaleElementReferenceException):
            part = driver.find_elements(By.CSS_SELECTOR, selector)[i]
            driver.execute_script("arguments[0].scrollIntoView({block: 'center'})", part)
            return action(part)
    raise AssertionError((selector, i))


def press(driver, scope, name):
    """Presses the visible button with this name."""
    for button in driver.find_elements(By.CSS_SELECTOR, scope + ' button'):
        if button.is_displayed() and button.text.strip() == name:
            driver.execute_script("arguments[0].scrollIntoView({block: 'center'})", button)
            button.click()
            return
    raise AssertionError((scope, name))


def pages(driver, base):
    for address in PAGES:
        driver.get(base + address)
        time.sleep(0.3)
        assert driver.execute_script("return document.querySelector('h1').textContent"), address
        clean(driver, address)
    report(f'{len(PAGES)} pagine aperte senza errori')


def chapters(driver, base):
    for folder in ('', 'en/'):
        figures = steps = benches = 0
        for path in CHAPTERS:
            where = folder + path
            ready(driver, f'{base}{where}/')
            driver.execute_async_script(WALK)
            number, moments, wrong = driver.execute_async_script(MOMENTS)
            assert not wrong, (where, wrong)
            figures += number
            steps += moments
            before = driver.execute_script(NUMBERS)
            for i in range(len(driver.find_elements(By.CSS_SELECTOR, SLIDERS))):
                for _ in range(4):
                    touch(driver, SLIDERS, i, lambda slider: slider.send_keys(Keys.ARROW_RIGHT))
            WebDriverWait(driver, 20, 0.2).until(
                lambda d, old=before: all(
                    a != b for a, b in zip(old, d.execute_script(NUMBERS), strict=True)
                ),
                message=f'{where}: un banco non risponde ai cursori',
            )
            for i in range(len(driver.find_elements(By.CSS_SELECTOR, TABS))):
                touch(driver, TABS, i, lambda tab: tab.is_displayed() and tab.click())
            benches += len(before)
            clean(driver, where)
        report(f'{folder or "it/"}: {figures} figure, {steps} momenti, {benches} banchi')


def forge(driver, base):
    ready(driver, base + 'lab.html')
    typed = driver.find_element(By.TAG_NAME, 'textarea')
    typed.clear()
    typed.send_keys("state x = 1;\nstate y = 0;\nx' = -y;\ny' = x;\nrun 6.3;\nshow x;\n")
    driver.find_element(By.ID, 'run').click()
    until(driver, "document.querySelectorAll('.results tbody tr').length > 0")
    for tab in driver.find_elements(By.CSS_SELECTOR, '.machine [role=tab]'):
        if tab.is_displayed():
            tab.click()
            until(driver, "!!document.querySelector('.machine .view svg, .machine .view table')")
    clean(driver, 'fucina')
    ready(driver, base + 'lab.html?capitolo=5&esercizio=impazienti')
    driver.find_element(By.ID, 'check').click()
    until(driver, "!!document.querySelector('#impazienti .failed')")
    press(driver, '#impazienti', 'Mostra la soluzione')
    lines = until(
        driver, "[...document.querySelectorAll('#impazienti .explained pre')].map(p => p.innerText)"
    )
    typed = driver.find_element(By.TAG_NAME, 'textarea')
    typed.clear()
    typed.send_keys('\n'.join(lines))
    press(driver, '#impazienti', 'Verifica')
    until(driver, "!!document.querySelector('#impazienti .passed')")
    clean(driver, 'esercizio')
    report('fucina: programma scritto a mano, viste, esercizio respinto e poi accettato')


def laboratories(driver, base):
    """The laboratories, a few steps each; the first match of Cohabitants is the guided one, up to its end."""
    text = 'document.querySelector("{}").innerText'
    ready(driver, base + 'gioco-della-vita.html')
    for name in ('Svuota', 'Riempi a caso', 'Un passo', 'Un passo'):
        press(driver, 'main', name)
    until(driver, text.format('.numbers') + '.startsWith("generazione 2 ")')
    # A challenge solved with three stones, which the page lays as if a finger had touched the flat drawing.
    ready(driver, base + 'gioco-della-vita.html#sfida.1.1')
    board = driver.find_element(By.CSS_SELECTOR, '.board')
    board.send_keys(Keys.SPACE, Keys.ARROW_RIGHT, Keys.SPACE, Keys.ARROW_DOWN, Keys.SPACE)
    press(driver, 'main', 'Fino in fondo')
    until(driver, text.format('.trail [role=status]') + '.startsWith("Riuscita")')
    clean(driver, 'sfida')
    ready(driver, base + 'duello.html')
    press(driver, 'main', 'Passi una generazione')
    until(driver, text.format('.numbers') + '.includes("turno 2 di 10")')
    clean(driver, 'duello')
    ready(driver, base + 'gioco.html#eta')
    driver.find_element(By.CSS_SELECTOR, '.ages .keys button:last-child').click()
    driver.find_element(By.ID, 'tab-setup').click()
    # A territory is chosen on the flat drawing: the one in relief is only opened, among the pages.
    drawing = driver.find_element(By.XPATH, "//label[contains(., 'Disegno')]//select")
    Select(drawing).select_by_visible_text('piano')
    press(driver, 'main', 'Partita guidata')
    deadline = time.monotonic() + 180
    while 'Da qui la partita è libera' not in driver.execute_script('return ' + text.format('.said')):
        assert time.monotonic() < deadline, driver.execute_script('return ' + text.format('.said'))
        # The others who are still playing, or else what the guide advises, a territory, another choice.
        driver.execute_script("""
          const fast = [...document.querySelectorAll('.dock button')].find(one => one.textContent === 'Avanti veloce');
          if (!fast.hidden) return fast.click();
          const choice = ['.card.advised', '.place.offered', '.choices-of-turn button:enabled'];
          const found = choice.map(one => document.querySelector(one)).find(Boolean);
          found?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        """)
        time.sleep(0.2)
    clean(driver, 'Coabitanti')
    ready(driver, base + 'lampade.html')
    for _ in range(9):
        press(driver, 'main', 'Un rintocco')
    until(driver, text.format('.said') + '.includes("La figura si ripete ogni 3 rintocchi")')
    clean(driver, 'lampade')
    ready(driver, base + 'pianeta.html')
    press(driver, 'main', 'Con i microbi')
    until(driver, text.format('.verdict') + ' !== ""')
    clean(driver, 'pianeta')
    ready(driver, base + 'isola.html#paine')
    driver.find_element(By.CSS_SELECTOR, '.story .primary').click()
    driver.find_element(By.CSS_SELECTOR, '.steps .waiting button').click()
    for _ in range(8):
        if driver.find_element(By.CSS_SELECTOR, '.comparison').is_displayed():
            break
        press(driver, 'main', 'Avanti di dieci anni')
    until(driver, "!document.querySelector('.comparison').hidden")
    clean(driver, 'Insula Nova')
    report(
        'laboratori: Ludus Vitae, una sfida, il duello, la partita guidata di Coabitanti, le lampade, il pianeta, l’isola'
    )


def narrow(engine, base):
    with engine(width=500, height=800) as driver:
        labs = (
            'lab.html',
            'gioco-della-vita.html',
            'atlante-delle-regole.html',
            'museo-dei-periodi.html',
            'duello.html',
            'lampade.html',
            'pianeta.html',
            'gioco.html',
            'isola.html',
        )
        for address in ('', *labs, *(path + '/' for path in CHAPTERS)):
            driver.get(base + address)
            time.sleep(0.4)
            if address.endswith('/'):
                driver.execute_async_script(WALK)
            wide = driver.execute_script('return document.documentElement.scrollWidth - innerWidth')
            assert wide <= 0, (address, wide)
            clean(driver, address)
    report('schermo stretto: nessuno scorrimento laterale della pagina')


def alone(engine):
    """The server is closed after the first visit: only the copy kept by sw.js is left."""
    with engine() as driver:
        with serve(secure=True) as base:
            driver.get(base)
            driver.execute_async_script('navigator.serviceWorker.ready.then(() => arguments[0]())')
            until(driver, 'navigator.serviceWorker.controller !== null')
        for address in ('', *(path + '/' for path in CHAPTERS), 'lab.html', 'lampade.html', 'en/regolatori/'):
            driver.get(base + address)
            if address.endswith('/'):
                until(driver, "document.documentElement.dataset.ready === 'true'")
                until(
                    driver,
                    "(document.querySelector('[data-figure]')?.scrollIntoView(), !!document.querySelector('.figure .count'))",
                )
            assert driver.execute_script("return document.querySelector('h1').textContent"), address
            clean(driver, address)
    report('senza rete: le pagine si aprono dalla copia conservata')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('engine', choices=ENGINES)
    name = parser.parse_args().engine
    engine, handler = ENGINES[name]
    with serve(handler=handler) as base:
        with engine() as driver:
            print(name, driver.capabilities['browserVersion'])
            pages(driver, base)
            chapters(driver, base)
            forge(driver, base)
            laboratories(driver, base)
        narrow(engine, base)
    alone(engine)
    print('SUPERATA:', name)


if __name__ == '__main__':
    main()
