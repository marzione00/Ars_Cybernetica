"""The laboratories that are not scenes: the lamps of Kauffman and the planet that is built, as a reader uses them."""

import re

from playwright.sync_api import expect
from served import chromium, report, serve, watched

BROKEN = re.compile(r'NaN|undefined|Infinity')


def figures(page):
    """The numbers written under the wood."""
    text = page.locator('.numbers').inner_text()
    assert not BROKEN.search(text), text
    return [float(one.replace('.', '').replace(',', '.')) for one in re.findall(r'\d[\d.]*(?:,\d+)?', text)]


def press(page, name):
    page.get_by_role('button', name=name, exact=True).click()


def lamps(page, base):
    page.goto(base + 'lampade.html')
    said = page.locator('.said')
    expect(page.locator('.told tbody tr')).to_have_count(4)
    for _ in range(9):
        press(page, 'Un rintocco')
    expect(said).to_contain_text('La figura si ripete ogni 3 rintocchi')
    # An error by the keyboard: the second lamp, and what becomes of it.
    wood = page.locator('.wood')
    wood.focus()
    page.keyboard.press('ArrowRight')
    expect(page.locator('.rule-of-lamp p').first).to_contain_text('La lampada 2 osserva')
    page.keyboard.press(' ')
    expect(page.locator('.numbers')).to_contain_text('lampade alterate 1')
    for _ in range(14):
        press(page, 'Un rintocco')
    expect(said).to_contain_text(re.compile(r'si è spento|stessa figura|un’altra figura'))
    # The answers of a rule: with every answer the same the lamp rests.
    cases = page.locator('.cases .case')
    expect(cases).to_have_count(4)
    for i in range(4):
        if ': spenta' in cases.nth(i).get_attribute('aria-label'):
            cases.nth(i).click()
            expect(cases.nth(i)).to_be_focused()
    expect(page.locator('.character')).to_contain_text('sempre nello stesso modo')
    report('lampade: una figura, un errore, una regola riscritta')
    # The map: a touch on it takes the network elsewhere.
    states = page.locator('.map-of-states')
    states.scroll_into_view_if_needed()
    box = states.bounding_box()
    for x in range(3, 8):
        states.click(position={'x': box['width'] * x / 10, 'y': box['height'] / 2})
    page.get_by_role('button', name='Guardala: figura 1').click()
    expect(said).not_to_contain_text('cerca')
    for number in ('6', '8', '30', '60', '100'):
        page.get_by_role('combobox', name='Lampade').select_option(label=number)
        expect(page.locator('.mapped')).to_be_visible(visible=int(number) <= 10)
        assert figures(page)[2] == int(number)
    slider = page.get_by_label('Lampade osservate da ciascuna')
    for watched_lamps, kind in ((6, 'a caso'), (6, 'annidate'), (0, 'annidate'), (3, 'a caso')):
        page.get_by_role('combobox', name='Regole').select_option(label=kind)
        slider.fill(str(watched_lamps))
        press(page, 'Un rintocco')
        press(page, 'Un errore a caso')
        press(page, 'Un rintocco')
        assert not BROKEN.search(page.locator('#lamps').inner_html()), (watched_lamps, kind)
        expect(cases).to_have_count(2**watched_lamps)
    page.get_by_role('button', name='Costruisci').click()
    expect(page.locator('.crowd [role=status]')).to_contain_text('la soglia si trova a 2', timeout=60000)
    report('lampade: la mappa degli stati, reti di ogni grandezza, la soglia')


def planet(page, base):
    page.goto(base + 'pianeta.html')
    rows = page.locator('#planet tbody tr')
    lived = {}
    for i, model in enumerate(page.locator('.models button').all()):
        name = model.inner_text()
        model.click()
        expect(rows).to_have_count(min(6, i + 1))
        lived[name] = float(rows.first.locator('th').inner_text().replace(',', '.'))
        said = page.locator('.verdict').inner_text()
        assert said and not BROKEN.search(page.locator('main').inner_text()), said
        assert not BROKEN.search(page.locator('#planet').inner_html()), name
    assert lived['Senza vulcani'] == 0 and lived['Vulcani e rocce'] == 6, lived
    assert lived['Con i microbi'] < 3 < lived['Microbi e più vulcani'], lived
    for slider in page.locator('#planet input[type=range]').all():
        slider.focus()
        slider.press('End')
    for box in page.locator('#planet input[type=checkbox]').all():
        box.uncheck()
    page.get_by_role('button', name='Comincia la storia').click()
    expect(rows.first.locator('td').first).to_have_text('4')
    expect(rows.first.locator('td').nth(2)).to_have_text('nessuno')
    page.get_by_role('button', name='Altri accidenti').click()
    report('pianeta: sei esempi, cursori, caselle, tavola e giudizio finale')


def moving(base):
    """Without the preference for less motion the bell rings by itself, the story passes in time, and a new one takes its
    place."""
    with chromium() as context:
        page = watched(context, base)
        page.goto(base + 'lampade.html')
        press(page, 'Suona la campana')
        page.wait_for_timeout(2500)
        press(page, 'Ferma la campana')
        rung = figures(page)
        assert rung[0] >= 2
        page.wait_for_timeout(600)
        assert figures(page) == rung
        page.click('#theme')
        page.goto(base + 'pianeta.html')
        press(page, 'Con i microbi')
        page.wait_for_timeout(1500)
        half = page.locator('.clock').inner_text()
        assert page.locator('.verdict').inner_text() == ''
        press(page, 'Senza vulcani')
        page.wait_for_timeout(500)
        assert page.locator('.clock').inner_text() != half
        expect(page.locator('.verdict')).to_contain_text('gelato', timeout=15000)
        expect(page.locator('#planet tbody tr')).to_have_count(1)
        assert not page.wrong, page.wrong
    report('la campana suona e si ferma; la storia del pianeta scorre, e una nuova ne prende il posto')


def finger(base):
    """On a phone a touch lights a lamp."""
    with chromium(viewport={'width': 390, 'height': 800}, has_touch=True, is_mobile=True) as context:
        page = watched(context, base)
        page.goto(base + 'lampade.html')
        page.locator('.wood').tap(position={'x': 180, 'y': 160})
        expect(page.locator('.numbers')).to_contain_text('lampade alterate 1')
        assert not page.wrong, page.wrong
    report('telefono: un tocco accende una lampada')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            for part in (lamps, planet):
                part(page, base)
                assert not page.wrong, (part.__name__, page.wrong)
        moving(base)
        finger(base)
    print('SUPERATA: labs')


if __name__ == '__main__':
    main()
