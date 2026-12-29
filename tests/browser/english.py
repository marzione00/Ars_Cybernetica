"""The English pages: the same path and the same forge, with no Italian left on the screen."""

import re

from playwright.sync_api import expect
from served import CHAPTERS, ROOT, chromium, ready, report, serve, walk, watched

SOURCE = (ROOT / 'tests/support/italian.mjs').read_text()
WORDS = re.search(r'\(\?:il\|gli.*?\)(?=\(\?!)', SOURCE)[0]
ITALIAN = re.compile(r'(?<![\w.{-])' + WORDS + r'(?!\w|-\d)', re.I)  # IL-2 is a molecule


def read(page, where):
    text = page.evaluate("document.body.innerText + ' ' + document.title")
    names = page.evaluate(
        "[...document.querySelectorAll('[aria-label],[title]')].map(n => n.ariaLabel ?? n.title).join(' · ')"
    ).replace('Italiano', '')
    found = ITALIAN.search(text) or ITALIAN.search(names) or re.search('[«»—]', text)
    assert not found, (where, found[0], text[max(0, found.start() - 60) : found.end() + 60])


def play(page):
    """A match of «Coabitanti» to its end: every sentence of the game passes under the eyes of read()."""
    for i in range(200):
        fast = page.get_by_role('button', name='Fast forward')
        if fast.is_visible():
            fast.click()
        read(page, 'game')
        if 'match over' in page.locator('.numbers').inner_text():
            return
        choices = page.locator('.card:enabled, .place.offered, .choices-of-turn button:enabled')
        choices.nth(i % choices.count()).click()
    raise AssertionError('the match does not end')


def main():
    with serve() as base, chromium(locale='en-GB', reduced_motion='reduce') as context:
        page = watched(context, base)
        for name in ('en/', 'en/credits.html', 'en/lexicon.html'):
            page.goto(base + name)
            read(page, name)
        page.goto(base + 'en/planet.html')
        for model in page.locator('.models button').all():
            model.click()
            read(page, 'planet')
        ready(page, base + 'en/game.html')
        read(page, 'game')
        page.locator('.proem').get_by_role('button', name='Begin', exact=True).click()
        play(page)
        page.locator('.finale').get_by_role('button', name='All the ages', exact=True).click()
        ages = page.locator('.ages')
        for i in range(ages.locator('li button').count()):
            read(page, 'ages')
            ages.locator('li button').nth(i).click()
            read(page, 'opening')
            page.locator('.proem').get_by_role('button', name='All the ages', exact=True).click()
        ages.get_by_role('button', name='Free match', exact=True).click()
        for name in ('Guided match', 'New island'):
            page.click('#tab-setup')
            page.locator('.drawer').get_by_role('button', name=name, exact=True).click()
            play(page)
        ready(page, base + 'en/island.html')
        read(page, 'experiments')
        # The words of the eight experiments, those of the steps included.
        words = page.evaluate(
            """import(new URL('../assets/insula/history.mjs', location.href)).then(({ HISTORY }) =>
                 Object.values(HISTORY).flatMap(({ title, when, story, steps, then, here }) =>
                   [title, when, ...story, then, here({}, [1, 2, 3, 4]),
                    ...Object.values(steps).flatMap(([asked, found]) => [asked, found({}, 1)])]))"""
        )
        assert len(words) > 90
        for text in words:
            assert not ITALIAN.search(text), text
        page.locator('.choice .primary').click()
        for _ in range(12):
            page.get_by_role('button', name='Ten years on', exact=True).click()
        for tab in ('people', 'climate', 'trends', 'notebook'):
            page.click('#tab-' + tab)
            read(page, 'island')
        ready(page, base + 'en/game-of-life.html')
        for lattice in ('squares', 'hexagons'):
            page.click('#tab-pavement')
            page.get_by_role('combobox', name='Places').select_option(label=lattice)
            page.click('#tab-forms')
            for card in page.locator('.forms button').all():
                card.click()
                read(page, 'life')
            for name in ('Put it down', 'Strike', 'Empty', 'One step', 'Fill at random', 'Preview', 'Share'):
                page.get_by_role('button', name=name, exact=True).click()
                read(page, 'life')
        page.click('#tab-people')
        read(page, 'life')
        page.click('#tab-trail')
        read(page, 'life')
        page.get_by_role('button', name='Compose a challenge').click()
        read(page, 'bench')
        page.get_by_role('button', name='All the challenges').click()
        read(page, 'chart')
        for address in ('oggi', 'sfida.1.1', 'sfida.3.7', 'sfida.6.4', 'gara.q.4.r.12-12-2o.12-11-o.1-1-5'):
            page.evaluate(f"location.hash = '#{address}'")
            read(page, address)
            hint = page.get_by_role('button', name='A hint')
            if hint.is_visible():
                hint.click()
            page.get_by_role('button', name='To the end').click()
            read(page, address)
        # The words of all the challenges, those for who succeeds included.
        words = page.evaluate(
            """import(new URL('../assets/life/trail/charges.mjs', location.href)).then(({ CHARGES, PLACES }) =>
                 [...Object.values(CHARGES), ...Object.values(PLACES)].flatMap(one => Object.values(one)))"""
        )
        assert len(words) == 252
        for text in words:
            assert not ITALIAN.search(text), text
        ready(page, base + 'en/duel.html')
        for name in ('Preview', 'Let a generation pass'):
            page.get_by_role('button', name=name, exact=True).click()
            read(page, 'duel')
        page.click('#tab-rules')
        read(page, 'duel')
        for name in ('en/atlas-of-rules.html', 'en/museum-of-periods.html'):
            ready(page, base + name)
            read(page, name)
        page.goto(base + 'en/lamps.html')
        for number in ('10', '30', '100'):
            page.get_by_role('combobox', name='Lamps').select_option(label=number)
            for name in ('One stroke', 'An error at random', 'One stroke', 'Another evening'):
                page.get_by_role('button', name=name, exact=True).click()
                read(page, 'lamps')
        page.get_by_role('button', name='Build 480').click()
        page.wait_for_timeout(4000)
        read(page, 'lamps')
        page.goto(base)
        expect(page.locator('#english')).to_be_visible()
        report('pagine: testo in inglese, e quella italiana indica la versione inglese')
        for path in CHAPTERS:
            ready(page, f'{base}en/{path}/')
            page.select_option('#depth', '3')
            walk(page)
            for figure in page.locator('article .figure').all():
                while (
                    figure.locator('.tools button').count()
                    and figure.locator('.tools button').nth(2).is_enabled()
                ):
                    figure.locator('.tools button').nth(2).click()
                    read(page, path)
            for bench in page.locator('.bench').all():
                for tab in bench.locator('[role=tab]:visible').all():
                    tab.click()
                    page.wait_for_timeout(300)
                    read(page, path)
                for name in ('From the first step', '30 repetitions'):
                    command = bench.get_by_role('button', name=name)
                    if command.is_visible():
                        command.click()
                        read(page, path)
        report('capitoli: testo, figure e banchi in inglese')
        ready(page, base + 'en/lab.html?chapter=5&exercise=stagione')
        page.click('#check')
        read(page, 'exercise')
        for name in ('Hint', 'Show the solution'):
            page.locator('#stagione').get_by_role('button', name=name).click()
        for section in ('exercises', 'examples', 'guide'):
            page.click('#tab-' + section)
            read(page, section)
        for wrong in ('let a = 1', 'show foo(1);', "state x = 1;\nx' = 1 / 0;\nrun 1;"):
            page.locator('textarea').fill(wrong)
            page.click('#run')
            read(page, wrong)
        report('fucina: esempi, esercizi, guida ed errori in inglese')
        assert not page.wrong, page.wrong
    print('SUPERATA: english')


if __name__ == '__main__':
    main()
