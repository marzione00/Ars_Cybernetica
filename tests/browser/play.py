"""The island of the first page and the planet that is built, as a reader uses them."""

import re

from playwright.sync_api import expect
from served import chromium, report, serve, watched

BROKEN = re.compile(r'NaN|undefined|Infinity')


def island(page, base):
    page.goto(base)
    page.locator('.isle h2').scroll_into_view_if_needed()
    figure = page.locator('.isle .figure')
    # The loops begin to light up by themselves, and stop when they are told.
    expect(figure.locator('.count')).to_have_text('2 / 15', timeout=15000)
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


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            planet(page, base)
            assert not page.wrong, page.wrong
        moving(base)
    print('SUPERATA: play')


if __name__ == '__main__':
    main()
