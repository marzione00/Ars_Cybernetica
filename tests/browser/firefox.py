"""The site in Firefox: pages, figures, benches, workshop, narrow screen and use without a network.

It is not among the suites of check.py, because it needs Selenium (python3 -m pip install selenium),
Firefox and geckodriver. FIREFOX and GECKODRIVER select the executables."""

import os
import shutil
import time
from contextlib import contextmanager, suppress

from figures import FAULTS
from selenium import webdriver
from selenium.common.exceptions import StaleElementReferenceException
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from served import CHAPTERS, PAGES, report, serve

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


@contextmanager
def firefox(width=1440, height=900, calm=True):
    options = webdriver.FirefoxOptions()
    options.add_argument('-headless')
    options.add_argument(f'--width={width}')
    options.add_argument(f'--height={height}')
    options.accept_insecure_certs = True
    options.web_socket_url = True
    options.set_preference('intl.accept_languages', 'it-IT')
    options.set_preference('ui.prefersReducedMotion', int(calm))
    if found := os.environ.get('FIREFOX') or shutil.which('firefox'):
        options.binary_location = found
    service = webdriver.FirefoxService(
        executable_path=os.environ.get('GECKODRIVER') or shutil.which('geckodriver')
    )
    driver = webdriver.Firefox(options=options, service=service)
    driver.set_script_timeout(120)
    driver.script.pin(WATCH)
    try:
        yield driver
    finally:
        driver.quit()


def until(driver, script, seconds=20):
    return WebDriverWait(driver, seconds, 0.1).until(lambda d: d.execute_script('return ' + script))


def ready(driver, address):
    driver.get(address)
    until(driver, "document.documentElement.dataset.ready === 'true'")


def clean(driver, where):
    assert (wrong := driver.execute_script('return window.__wrong')) == [], (where, wrong)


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
        assert driver.find_element(By.TAG_NAME, 'h1').text, address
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


def workshop(driver, base):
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
    clean(driver, 'officina')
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
    report('officina: programma scritto a mano, viste, esercizio respinto e poi accettato')


def narrow(base):
    with firefox(width=500, height=800) as driver:
        labs = (
            'lab.html',
            'gioco-della-vita.html',
            'atlante-delle-regole.html',
            'museo-dei-periodi.html',
            'lampade.html',
            'pianeta.html',
            'gioco.html',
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


def alone():
    """The server is closed after the first visit: only the copy kept by sw.js is left."""
    with firefox() as driver:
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
            assert driver.find_element(By.TAG_NAME, 'h1').text, address
            clean(driver, address)
    report('senza rete: le pagine si aprono dalla copia conservata')


def main():
    with serve() as base:
        with firefox() as driver:
            print('Firefox', driver.capabilities['browserVersion'])
            pages(driver, base)
            chapters(driver, base)
            workshop(driver, base)
        narrow(base)
    alone()
    print('SUPERATA: firefox')


if __name__ == '__main__':
    main()
