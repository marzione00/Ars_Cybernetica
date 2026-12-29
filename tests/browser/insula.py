"""Insula Nova as a reader uses it: the eight experiments, a free island with its control, the relief, a telephone."""

import json
import re

from playwright.sync_api import expect
from served import chromium, ready, report, serve, watched

PAGE = 'isola.html'
KEPT = 'cybernetica-esperimenti'
BROKEN = re.compile(r'NaN|undefined|Infinity|\bnull\b|\bfalse\b|\[object')
LONGEST = 32  # times ten years: an experiment that lasts longer is lost


def press(page, name):
    page.get_by_role('button', name=name, exact=True).click()


def sound(page):
    text = page.locator('#insula').inner_text()
    assert not BROKEN.search(text), (BROKEN.search(text), text[:300])


def year(page):
    return int(re.search(r'anno (\d+)', page.locator('.numbers').inner_text())[1])


def tune(page, name, value):
    page.click('#tab-climate')
    page.get_by_label(name).fill(value)


def answer(page, name, step):
    """What a step asks for: from its own command, or from the panel of the conditions."""
    if name == 'savana' and step in (1, 2, 3):
        return tune(page, 'Pioggia in un anno', ('0.7', '1.6', '2.8')[step - 1])
    if name == 'matteo' and step in (2, 3):
        return tune(page, 'Prelievo annuo delle capre', ('0.3', '0.6')[step - 2])
    if name == 'florida' and step == 2:
        return tune(page, 'Distanza dalla costa', '80')
    if name == 'fernandez' and step == 3:
        page.click('#tab-climate')
        return page.get_by_label('Rupi inaccessibili ai cani').uncheck()
    asked = page.locator('.steps .waiting button')
    if not asked.count():
        return None
    asked.click()
    if page.get_by_role('button', name='In un punto qualunque').is_visible():
        for _ in range(3):
            press(page, 'In un punto qualunque')
    return None


def experiments(page, base):
    """Each experiment from its address to the comparison. The islands are drawn by chance: one may need another try."""
    ready(page, base + PAGE)
    names = page.evaluate(
        """import(new URL('assets/insula/experiments.mjs', location.href)).then(({ EXPERIMENTS }) =>
             EXPERIMENTS.map(({ name }) => name))"""
    )
    expect(page.locator('.choice li')).to_have_count(len(names))
    for name in names:
        page.evaluate(f"location.hash = '#{name}'")
        expect(page.locator('.story')).to_be_visible()
        page.locator('.story .primary').click()
        page.click('#tab-notebook')
        done, asked = page.locator('.comparison'), None
        for _ in range(LONGEST):
            if done.is_visible():
                break
            step = page.locator('.steps .made').count()
            if step != asked:
                answer(page, name, step)
                page.click('#tab-notebook')
                asked = step
            if not done.is_visible():
                press(page, 'Avanti di dieci anni')
            sound(page)
        expect(done).to_be_visible()
        link = done.get_by_role('link', name='Nel percorso').get_attribute('href')
        assert re.fullmatch(r'\w+/#\w+', link), link
        done.get_by_role('button', name='Rimani sull’isola').click()
        expect(page.locator('.steps .waiting')).to_have_count(0)
    kept = page.evaluate(f"JSON.parse(localStorage.getItem('{KEPT}'))")
    assert sorted(kept) == sorted(names), kept
    report(f'esperimenti: {len(names)} compiuti dal primo passaggio al confronto')


def free(page, base):
    page.evaluate("history.replaceState(null, '', location.pathname)")
    ready(page, base + PAGE)
    expect(page.locator('.choice .when')).to_have_text('Completati: 8 di 8')
    page.locator('.choice .primary').click()
    assert year(page) == 0
    for _ in range(4):
        press(page, 'Avanti di dieci anni')
    assert year(page) == 40
    page.click('#tab-people')
    goats = page.locator('.species .is-goat')
    expect(goats.get_by_role('button', name='Togli: Capre')).to_be_disabled()
    press(page, 'Introduci: Capre')
    box = page.locator('.board').bounding_box()
    # The island is in the middle of what the panels leave free: a touch near there finds a place where goats can stand.
    page.mouse.click(box['x'] + box['width'] * 0.36, box['y'] + box['height'] * 0.46)
    expect(page.locator('.said')).to_have_text('Introdotta sull’isola: Capre.')
    expect(goats.locator('.value')).to_have_text('10')
    page.click('#tab-notebook')
    press(page, 'Separa un’isola di controllo')
    page.click('#tab-climate')
    for name in ('Colata di lava', 'Incendio', 'Tempesta', 'Insetticida'):
        press(page, name)
        sound(page)
    page.click('#tab-people')
    press(page, 'Togli: Capre')
    expect(goats.locator('.value')).to_have_text('0')
    press(page, 'Isola di controllo')
    expect(page.locator('#insula.controlled')).to_have_count(1)
    page.click('#tab-trends')
    expect(page.locator('.trends .is-goat .other')).to_have_count(1)
    expect(page.locator('.trends .is-goat')).to_contain_text('10')
    page.get_by_role('combobox', name='Rapidità').select_option(label='rapida')
    before = year(page)
    press(page, 'Avvia')
    page.wait_for_function(
        f"() => Number(/anno (\\d+)/.exec(document.querySelector('.numbers').textContent)[1]) > {before + 2}"
    )
    press(page, 'Ferma')
    sound(page)
    page.click('#tab-notebook')
    page.get_by_role('combobox', name='Isola', exact=True).select_option(label='piccola')
    assert year(page) == 0
    report('isola libera: specie, sventure, isola di controllo, tempo che scorre, isola piccola')


def mistrust(page, base):
    """What the browser has kept may be anything."""
    for kept in ('{"length": 9}', '["krakatoa", "krakatoa", 7, "<b>"]', 'x', 'null', '"paine"'):
        page.evaluate(f'localStorage.setItem({json.dumps(KEPT)}, {json.dumps(kept)})')
        ready(page, base + PAGE)
        expect(page.locator('.choice .when')).to_have_text(re.compile(r'Completati: [01] di 8'))
        sound(page)
    ready(page, base + PAGE + '#constructor')
    expect(page.locator('.choice')).to_be_visible()
    report('memoria del browser e indirizzi inattesi: la pagina si apre come la prima volta')


def in_relief(page):
    page.locator('.choice .primary').click()
    page.click('#tab-trends')
    page.get_by_role('combobox', name='Disegno').select_option(label='in rilievo')
    expect(page.locator('#insula.flat')).to_have_count(0)
    press(page, 'Avanti di dieci anni')
    board = page.locator('canvas.board')
    board.focus()
    for key in ('ArrowLeft', 'ArrowUp', '+', '-'):
        page.keyboard.press(key)
    press(page, 'Isola intera')
    page.wait_for_timeout(600)
    size = page.evaluate("(({ width, height }) => [width, height])(document.querySelector('canvas.board'))")
    assert min(size) > 100, size
    page.get_by_role('combobox', name='Disegno').select_option(label='piano')
    expect(page.locator('#insula.flat')).to_have_count(1)
    report('rilievo: l’isola si disegna, si gira con le frecce e ritorna piana')


def main():
    with serve() as base:
        with chromium(viewport={'width': 1280, 'height': 860}, reduced_motion='reduce') as context:
            page = watched(context, base)
            experiments(page, base)
            free(page, base)
            mistrust(page, base)
            in_relief(page)
            assert not page.wrong, page.wrong
        with chromium(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True) as context:
            page = watched(context, base)
            ready(page, base + PAGE + '#paine')
            begin = page.locator('.story .primary')
            expect(begin).to_be_in_viewport(ratio=1)
            begin.tap()
            page.locator('#tab-notebook').tap()
            page.locator('.steps .waiting button').tap()
            expect(page.locator('.steps .made')).to_have_count(1)
            page.locator('#tab-notebook').tap()
            for command in page.locator('.dock button:visible, .views button:visible').all():
                expect(command).to_be_in_viewport(ratio=0.95)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not page.wrong, page.wrong
            report('telefono: la descrizione e i comandi stanno nello schermo, un passaggio con un tocco')
    print('SUPERATA: insula')


if __name__ == '__main__':
    main()
