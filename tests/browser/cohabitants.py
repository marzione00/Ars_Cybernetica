"""«Coabitanti» as a reader uses it: the scenario, the guided match, a whole match, several people, the match that is
resumed, the relief."""

import json
import re

from playwright.sync_api import expect
from served import chromium, ready, report, serve, watched

PAGE = 'gioco.html'
BROKEN = re.compile(r'NaN|undefined|Infinity|\bnull\b|\[object')
SPECIES = ('Viridia', 'Anhela', 'Fermenta', 'Messoria', 'Textoria', 'Nubilia')
KEPT = 'cybernetica-partita'


def press(page, name):
    page.get_by_role('button', name=name, exact=True).click()


def hurry(page):
    """Lets the others play, until a person is asked or the match is over. They may finish by themselves meanwhile."""
    page.evaluate("""() => {
      const fast = [...document.querySelectorAll('.dock button')].find(one => one.textContent === 'Avanti veloce');
      if (!fast.hidden) fast.click();
    }""")


def enter(page, base):
    """The page, and a free match where the scenario would open."""
    ready(page, base + PAGE)
    if page.locator('.proem').is_visible():
        page.locator('.proem').get_by_role('button', name='Tutte le età').click()
        page.locator('.ages').get_by_role('button', name='Partita libera').click()


def begin(page, *people, guided=False):
    page.click('#tab-setup')
    for name in SPECIES:
        page.get_by_role('combobox', name=name, exact=True).select_option(
            label='una persona' if name in people else 'egoista'
        )
    press(page, 'Partita guidata' if guided else 'Nuova isola')
    page.click('#tab-air')


def sound(page):
    text = page.locator('#game').inner_html()
    assert not BROKEN.search(text), BROKEN.search(text)


def over(page):
    return 'partita conclusa' in page.locator('.numbers').inner_text()


def answer(page, turn=0):
    """Decides whatever a person is asked, in a way that changes with the turn."""
    cards = page.locator('.card:enabled')
    if cards.count():
        cards.nth(turn % cards.count()).click()
    elif page.locator('.place.offered').count():
        offered = page.locator('.place.offered')
        offered.nth(turn % offered.count()).click()
        if page.get_by_role('button', name='Basta una').is_visible():
            page.locator('.place.offered').first.click()
    else:
        page.locator('.choices-of-turn button:enabled').first.click()


def follow(page):
    """The guided match, by the keyboard alone."""
    begin(page, guided=True)
    steps = 0
    while True:
        hurry(page)
        said = page.locator('.said').inner_text()
        if 'Da qui la partita è libera' in said:
            break
        advised = page.locator('.card.advised')
        if advised.count():
            expect(page.locator('.card:enabled')).to_have_count(1)
            advised.focus()
        elif page.locator('.place.offered').count():
            page.locator('.place.offered').first.focus()
        else:
            page.locator('.choices-of-turn button:enabled').first.focus()
        page.keyboard.press('Enter')
        steps += 1
        assert steps < 20, said
    assert steps == 12, steps  # the second colony is a step of its own
    expect(page.locator('.card:enabled')).not_to_have_count(0)
    page.click('#tab-people')
    expect(page.locator('.species li').first).to_contain_text('Fusa con Anhela')
    sound(page)
    report('guida: undici decisioni con la tastiera, tutte le azioni, e poi la partita è libera')


def whole_match(page, *people):
    """A match to its end; every panel holds sound numbers at every turn."""
    begin(page, *people)
    asked = set()
    for i in range(400):
        hurry(page)
        if over(page):
            break
        asked.add(page.locator('.said').inner_text().split(' ')[0].rstrip('.'))
        answer(page, i)
        if i % 7 == 0:
            sound(page)
    assert over(page)
    assert {name for name in SPECIES if name in asked} == set(people), asked
    expect(page.locator('.said')).to_contain_text('Punti:')
    expect(page.locator('#panel-story .log .end')).to_have_count(1)
    turns = page.locator('#panel-story .log .turn').count()
    assert 1 <= turns <= 12
    expect(page.locator('.card:enabled')).to_have_count(0)
    sound(page)
    return turns


def to_the_end(page):
    """The scenario until its last sheet: always the action that brings most colonies."""
    for _ in range(200):
        hurry(page)
        if page.locator('.finale').is_visible():
            return
        if page.locator('.mutation').count():
            page.locator('.mutation').first.click()
            continue
        gains = page.locator('.card:enabled:not(.mutation)').evaluate_all(
            """cards => cards.map(card => {
              const text = card.querySelector('.hint > span')?.textContent ?? '';
              return [Number(text.replace('−', '-')) || 0, card.dataset.action];
            })"""
        )
        if gains:
            page.locator(f'.card[data-action={max(gains)[1]}]').click()
        else:
            answer(page)
    raise AssertionError('the scenario does not end')


def scenario(page, base):
    """The Great Oxidation: its opening, its meters, the mutations, the forecast, the finale and the way back."""
    ready(page, base + PAGE)
    opening = page.locator('.proem')
    expect(opening).to_be_visible()
    opening.get_by_role('button', name='Comincia').focus()
    page.keyboard.press('Escape')
    expect(opening).to_be_hidden()
    expect(page.locator('.numbers')).to_contain_text('di 12')
    ready(page, base + PAGE + '#ossidazione')
    expect(opening).to_be_visible()
    opening.locator('label', has_text='aspra').click()
    expect(opening.locator('.goals')).to_contain_text('almeno a 17')
    opening.locator('label', has_text='clemente').click()
    expect(opening.locator('.goals')).to_contain_text('almeno a 11')
    opening.get_by_role('button', name='Comincia').click()
    expect(page.locator('.numbers')).to_have_text('turno 1 di 10')
    expect(page.locator('.meters')).to_be_visible()
    expect(page.locator('.meter')).to_have_count(4)
    expect(page.locator('.seals .held')).to_have_count(1)
    hurry(page)
    expect(page.locator('.hint .more').first).to_be_visible()
    page.click('#tab-people')
    expect(page.locator('.species > li')).to_have_count(4)
    expect(page.locator('.traits').first).to_contain_text('Fioritura')
    page.click('#tab-air')
    page.locator('.card[data-action=spread]').click()
    page.locator('.card:enabled').first.click() if page.locator('.card:enabled').count() else None
    to_the_end(page)
    sound(page)
    finale = page.locator('.finale')
    expect(finale.locator('.goals li')).to_have_count(3)
    expect(page.locator('.track')).to_be_hidden()
    heat = page.locator('.meter.heat b').inner_text()
    slider = finale.locator('input[type=range]')
    slider.focus()
    page.keyboard.press('Home')
    expect(finale.locator('output')).to_have_text('l’inizio')
    expect(page.locator('.meter.heat b')).to_have_text('24°')
    page.keyboard.press('End')
    expect(page.locator('.meter.heat b')).to_have_text(heat)
    finale.get_by_role('button', name='Rigioca').click()
    expect(finale).to_be_hidden()
    expect(page.locator('.numbers')).to_have_text('turno 1 di 10')
    page.click('#tab-setup')
    page.locator('.drawer').get_by_role('button', name='Le età dell’isola').click()
    expect(page.locator('.ages')).to_be_visible()
    page.locator('.ages').get_by_role('button', name='Partita libera').click()
    expect(page.locator('.meters')).to_be_hidden()
    report('scenario: apertura, livelli, indicatori, mutazioni, finale e ritorno all’isola iniziale')


def campaign(page, base):
    """The ten ages, one after the other, each to its last sheet; the seals that are won remain in the list."""
    page.evaluate('localStorage.clear()')
    ready(page, base + PAGE + '#eta')
    ages = page.locator('.ages')
    expect(ages.locator('li')).to_have_count(10)
    most = 0
    for i in range(10):
        title = ages.locator('li b').nth(i).inner_text()
        ages.locator('li button').nth(i).click()
        opening = page.locator('.proem')
        expect(opening.locator('h2')).to_have_text(title)
        expect(opening.locator('.goals li')).to_have_count(3)
        opening.locator('label', has_text='clemente').click()
        opening.get_by_role('button', name='Comincia').click()
        to_the_end(page)
        sound(page)
        finale = page.locator('.finale')
        expect(finale.locator('.when')).to_have_text(title)
        most += finale.locator('.goals .held').count()
        finale.get_by_role('button', name='Tutte le età').click()
        expect(ages.locator('.when')).to_have_text(f'Sigilli: {most} di 30')
    assert most > 5, most
    # A damaged memory is as if there were none.
    page.evaluate('localStorage.setItem(\'cybernetica-sigilli\', \'{"faint":{"clement":"<b>"},"x":3}\')')
    page.reload()
    page.wait_for_selector('html[data-ready=true]')
    expect(ages.locator('.when')).to_have_text('Sigilli: 0 di 30')
    page.evaluate('localStorage.clear()')
    report(f'campagna: le dieci età giocate fino in fondo, {most} sigilli su 30 conservati nell’elenco')


def opening_fits(page):
    """On a telephone the button that begins is reached without scrolling."""
    box = page.locator('.proem').get_by_role('button', name='Comincia').bounding_box()
    assert box['y'] + box['height'] <= 844, box


def take_back(page, base):
    begin(page, 'Viridia')
    hurry(page)
    expect(page.get_by_role('button', name='Annulla')).to_be_disabled()
    page.locator('.card:enabled').first.click()
    hurry(page)
    kept = page.evaluate('name => JSON.parse(localStorage.getItem(name))', KEPT)
    assert len(kept['log']) >= 6
    press(page, 'Annulla')
    expect(page.locator('.said')).to_contain_text('1 di 2')
    answer(page)
    hurry(page)
    numbers = page.locator('.numbers').inner_text()
    enter(page, base)
    expect(page.locator('.numbers')).to_have_text(numbers)
    # What is kept is read with distrust: a damaged match is as if there were none.
    kept = page.evaluate('name => JSON.parse(localStorage.getItem(name))', KEPT)
    for change in (
        {'log': ['volare']},
        {'log': [[1]] * 9000},
        {'seed': '<img>'},
        {'players': ['person']},
        {'rules': None},
        {'players': ['person', 'x', 'person', 'person', 'person', 'person']},
        {'scenario': 'constructor'},
        {'scenario': 'oxidation', 'level': '__proto__'},
        {'skill': 'toString'},
    ):
        page.evaluate(
            '([name, text]) => localStorage.setItem(name, text)', [KEPT, json.dumps({**kept, **change})]
        )
        enter(page, base)
        expect(page.locator('.numbers')).to_contain_text('turno 1 di 12')
    page.evaluate("name => localStorage.setItem(name, '{')", KEPT)
    enter(page, base)
    report('partita: si annulla, si riprende dopo una visita, e una copia guasta non fa nulla')


def look_around(page):
    """A territory tells who lives there, by the mouse and by the keyboard."""
    begin(page, 'Viridia')
    hurry(page)
    home = page.locator('.place[aria-label*="Viridia"]').first
    home.click()
    expect(page.locator('.place-card')).to_contain_text('Viridia 2')
    home.click()
    expect(page.locator('.place-card')).to_be_hidden()
    expect(page.locator('.place[role=button]')).to_have_count(36)
    page.click('#tab-setup')
    press(page, 'Gioca cento partite')
    expect(page.locator('#panel-setup [role=status]')).to_contain_text('di 100', timeout=90000)
    share = re.search(r'(\d+)%', page.locator('#panel-setup [role=status]').inner_text()).group(1)
    assert 35 < int(share) < 75, share
    page.get_by_label('i virus colpiscono chi è fitto').uncheck()
    press(page, 'Nuova isola')
    report(f'territori e prove: chi vi abita, e cento isole senza lettore, {share}% ancora abitabili')


def in_relief(page):
    """The relief, which here is imitated by a program: few pictures, and the hands of the reader."""
    page.set_viewport_size({'width': 800, 'height': 620})
    page.click('#tab-setup')
    page.get_by_role('combobox', name='Disegno').select_option(label='in rilievo')
    expect(page.locator('#game:not(.flat) canvas.board')).to_have_count(1)
    begin(page, 'Viridia')
    hurry(page)
    board = page.locator('canvas.board')
    board.focus()
    for key in ('ArrowRight', 'ArrowRight', 'ArrowDown'):
        page.keyboard.press(key)
    expect(page.locator('.place-card')).to_be_visible()
    told = page.locator('.place-card b').inner_text()
    page.keyboard.press('Shift+ArrowLeft')
    page.keyboard.press('ArrowLeft')
    page.keyboard.press('Enter')
    assert page.locator('.place-card b').inner_text(), told
    for name in ('Avvicina', 'Allontana', 'Isola intera'):
        press(page, name)
    page.get_by_role('button', name=re.compile('Tema')).click()
    page.wait_for_timeout(400)
    for i in range(12):
        hurry(page)
        if page.locator('.card:enabled').count():
            answer(page, i)
        else:
            page.locator('.choices-of-turn button:enabled').last.click()
    sound(page)
    # An empty picture takes a few thousand bytes.
    assert len(board.screenshot(timeout=60000)) > 100_000
    report('rilievo: tastiera, vista, tema chiaro, e qualche turno sull’isola disegnata')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            scenario(page, base)
            campaign(page, base)
            enter(page, base)
            expect(page.locator('#game.flat')).to_have_count(1)
            follow(page)
            turns = whole_match(page, 'Viridia')
            several = whole_match(page, 'Anhela', 'Messoria', 'Textoria', 'Nubilia')
            report(
                f'partite: una persona, {turns} turni; quattro persone allo stesso schermo, {several} turni'
            )
            take_back(page, base)
            look_around(page)
            in_relief(page)
            assert not page.wrong, page.wrong
        with chromium(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True) as context:
            page = watched(context, base)
            ready(page, base + PAGE)
            opening_fits(page)
            page.locator('.proem').get_by_role('button', name='Comincia').tap()
            # Without haste, as it is seen by who does not touch anything: the others choose one after the other.
            expect(page.locator('.card:enabled').first).to_be_visible(timeout=15000)
            page.locator('.card:enabled').first.tap()
            expect(page.locator('.slots svg').first).to_be_visible()
            page.locator('#tab-people').tap()
            expect(page.locator('#panel-people')).to_be_visible()
            page.locator('#tab-people').tap()
            expect(page.locator('#panel-people')).to_be_hidden()
            to_the_end(page)
            box = page.locator('.finale').bounding_box()
            assert box['x'] >= 0 and box['x'] + box['width'] <= 390 and box['y'] > 300, box
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not page.wrong, page.wrong
            report('telefono: l’apertura e il finale stanno nello schermo, si prenota con un tocco')
    print('SUPERATA: cohabitants')


if __name__ == '__main__':
    main()
