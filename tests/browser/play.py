"""The island of the first page, the planet that is built and the game, as a reader uses them."""

import re

from playwright.sync_api import expect
from served import chromium, report, serve, watched

BROKEN = re.compile(r'NaN|undefined|Infinity')


def island(page, base):
    page.goto(base)
    page.locator('.isle h2').scroll_into_view_if_needed()
    figure = page.locator('.isle .figure')
    # The loops begin to light up by themselves, and stop when they are told.
    expect(figure.locator('.count')).to_have_text('2 / 14', timeout=15000)
    figure.get_by_role('button', name='Pausa').click()
    held = figure.locator('.count').inner_text()
    page.wait_for_timeout(5000)
    expect(figure.locator('.count')).to_have_text(held)
    report('pagina di ingresso: gli anelli dell’isola si accendono, e si fermano a richiesta')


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
    """Without the preference for less motion the story passes in time, and a new one takes its place."""
    with chromium() as context:
        page = watched(context, base)
        island(page, base)
        page.goto(base + 'pianeta.html')
        page.get_by_role('button', name='Con i microbi').click()
        page.wait_for_timeout(1500)
        half = page.locator('.clock').inner_text()
        assert page.locator('.verdict').inner_text() == ''
        page.get_by_role('button', name='Senza vulcani').click()
        page.wait_for_timeout(500)
        assert page.locator('.clock').inner_text() != half
        expect(page.locator('.verdict')).to_contain_text('gelato', timeout=15000)
        expect(page.locator('#planet tbody tr')).to_have_count(1)
        assert not page.wrong, page.wrong
    report('pianeta: la storia scorre, e una nuova prende il posto della precedente')


def game(page, base):
    page.goto(base + 'gioco.html')
    expect(page.locator('.place')).to_have_count(37)
    end = page.get_by_role('button', name='Concludi il turno')
    expect(end).to_be_disabled()
    # By the keyboard: an action, a place, the end of the turn.
    page.get_by_role('button', name='Diffondersi').focus()
    page.keyboard.press('Enter')
    offered = page.locator('.place.open-place')
    count = offered.count()
    assert count > 1
    offered.first.focus()
    page.keyboard.press('Enter')
    expect(page.locator('.place.chosen')).to_have_count(1)
    page.keyboard.press('Enter')
    expect(page.locator('.place.chosen')).to_have_count(0)
    expect(end).to_be_disabled()
    page.keyboard.press(' ')
    end.click()
    expect(page.locator('.turn')).to_have_text('Turno 2 di 14')
    expect(page.locator('.log li').first).to_contain_text('Viridia si diffonde')
    # By the mouse, to the end of the match, with every action in turn.
    names = ['Contendere', 'Convivere', 'Diffondersi', 'Adattarsi', 'Moderarsi']
    turn = 0
    while page.locator('.turn').inner_text() != 'Partita conclusa':
        turn += 1
        for name in names[turn % 5 :] + names:
            action = page.get_by_role('button', name=name, exact=True)
            if action.is_enabled():
                break
        action.click()
        if page.locator('.place.open-place').count():
            page.locator('.place.open-place').first.click()
        end.click()
        assert not BROKEN.search(page.locator('#game').inner_html()), name
    assert turn <= 13
    for name in names:
        expect(page.get_by_role('button', name=name, exact=True)).to_be_disabled()
    for species in ('Anhela', 'Fermenta', 'Messoria', 'Viridia'):
        page.get_by_label('Specie da governare').select_option(label=species)
        expect(page.locator('.people .mine strong')).to_have_text(species)
        expect(page.locator('.turn')).to_have_text('Turno 1 di 14')
    page.get_by_label('Le altre').select_option(label='prudenti')
    page.get_by_role('button', name='Nuova isola').click()
    report('gioco: una partita intera, con la tastiera e con il mouse, e quattro specie')
    page.get_by_role('button', name='Gioca cento partite').click()
    last = page.locator('.trials tbody tr').last.locator('td').first
    expect(last).to_have_text(re.compile(r'^(?:99|100)%$'), timeout=60000)
    page.wait_for_timeout(1500)
    shares = [row.locator('td').first.inner_text() for row in page.locator('.trials tbody tr').all()]
    report('gioco: cento partite per ogni caso, isole salvate ' + ', '.join(shares))


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            planet(page, base)
            game(page, base)
            assert not page.wrong, page.wrong
        moving(base)
    print('SUPERATA: play')


if __name__ == '__main__':
    main()
