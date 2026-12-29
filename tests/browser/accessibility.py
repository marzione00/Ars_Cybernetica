"""Accessibility: the rules of WCAG 2.2 that axe-core can decide, in both themes, and the keyboard."""

from playwright.sync_api import expect
from served import CHAPTERS, ROOT, chromium, ready, report, serve, walk, watched

AXE = (ROOT / 'node_modules/axe-core/axe.min.js').read_text()
RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
PLACES = [
    ('', None),
    ('crediti.html', None),
    ('en/', None),
    ('en/credits.html', None),
    ('lessico.html', '#search button'),
    ('en/lexicon.html', None),
    ('gioco-della-vita.html', '.forms button'),
    ('gioco-della-vita.html', '#tab-pavement'),
    ('gioco-della-vita.html', '#tab-people'),
    ('gioco-della-vita.html', '#tab-trail'),
    ('gioco-della-vita.html#sfide', None),
    ('gioco-della-vita.html#sfida.3.7', None),
    ('gioco-della-vita.html#oggi', None),
    ('gioco-della-vita.html#sfide', '.chart .keys button:first-child'),
    ('en/game-of-life.html', None),
    ('duello.html', None),
    ('duello.html', '#tab-rules'),
    ('en/duel.html', None),
    ('atlante-delle-regole.html', '.cards button'),
    ('en/atlas-of-rules.html', None),
    ('museo-dei-periodi.html', None),
    ('en/museum-of-periods.html', None),
    ('lampade.html', '.crowd button'),
    ('en/lamps.html', None),
    ('pianeta.html', '.models button:last-child'),
    ('en/planet.html', None),
    ('gioco.html', None),
    ('gioco.html#ossidazione', '.proem .primary'),
    ('gioco.html#ossidazione', '.proem .primary', '#tab-people'),
    ('gioco.html#ossidazione', '.proem .primary', '#tab-story'),
    ('gioco.html#ossidazione', '.proem .primary', '#tab-setup'),
    ('gioco.html#eta', None),
    ('gioco.html#asteroide', None),
    ('gioco.html#eta', '.ages .keys button:last-child', '#tab-air'),
    ('en/game.html', None),
    ('isola.html', None),
    ('isola.html#fernandez', None),
    ('isola.html#fernandez', '.story .primary', '#tab-people'),
    ('isola.html#savana', '.story .primary', '#tab-climate'),
    ('isola.html#savana', '.story .primary', '#tab-trends'),
    ('en/island.html', '.choice .primary'),
    *((path + '/', None) for path in CHAPTERS),
    *((f'en/{path}/', None) for path in CHAPTERS),
    ('', '#chapters summary'),
    ('', '#labs summary'),
    ('lab.html', None),
    ('lab.html', '#tab-guide'),
    ('lab.html?capitolo=5&esercizio=stagione', '#check'),
    ("lab.html#state x = 1; state y = 0; x' = -y; y' = x; run 9; show x;", None),
]

# The pages whose parts are made in the browser say when they are ready, like the chapters.
WORKING = (
    'lab.html',
    'gioco-della-vita.html',
    'game-of-life.html',
    'atlante-delle-regole.html',
    'atlas-of-rules.html',
    'museo-dei-periodi.html',
    'museum-of-periods.html',
    'duello.html',
    'duel.html',
    'lampade.html',
    'lamps.html',
    'pianeta.html',
    'planet.html',
    'gioco.html',
    'game.html',
    'isola.html',
    'island.html',
    'lessico.html',
    'lexicon.html',
)


def judge(page, where):
    page.evaluate(AXE)
    found = page.evaluate(
        'rules => axe.run({ runOnly: rules }).then(r => r.violations.map(v => '
        '[v.id, v.nodes.length, v.nodes[0].target.join(" "), v.nodes[0].failureSummary]))',
        RULES,
    )
    return [(where, *one) for one in found]


def keyboard(page, base):
    ready(page, base + 'lab.html')
    tabs = page.locator('.machine [role=tab]:visible')
    tabs.first.focus()
    page.keyboard.press('ArrowRight')
    expect(tabs.nth(1)).to_be_focused()
    expect(tabs.nth(1)).to_have_attribute('aria-selected', 'true')
    page.locator('.machine .tools button').nth(2).focus()
    page.keyboard.press('Enter')
    expect(page.locator('.machine .status')).to_contain_text('Passo 1')
    # The editor does not hold who moves with Tab.
    page.focus('textarea')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    assert page.evaluate("document.activeElement.tagName !== 'TEXTAREA'")
    page.goto(base)
    page.keyboard.press('Tab')
    expect(page.locator('.skip')).to_be_focused()
    report('tastiera: schede con le frecce, passi, uscita dall’editor, salto al contenuto')


def main():
    with serve() as base:
        for theme in ('scuro', 'chiaro'):
            for size in ((1440, 900), (390, 844)):
                with chromium(
                    viewport={'width': size[0], 'height': size[1]}, reduced_motion='reduce'
                ) as context:
                    context.add_init_script(f"localStorage.setItem('lab-tema', '{theme}')")
                    page = watched(context, base)
                    found = []
                    for address, *controls in PLACES:
                        page.goto(base + address)
                        chapter = address.removeprefix('en/').rstrip('/') in CHAPTERS
                        if chapter or any(name in address for name in WORKING):
                            page.wait_for_selector('html[data-ready=true]')
                        for control in filter(None, controls):
                            page.evaluate('s => document.querySelector(s).click()', control)
                        if chapter:
                            page.select_option('#depth', '3')
                            walk(page)
                            # At the end of a chapter the side panel leaves with it, under the header.
                            page.evaluate('scrollTo(0, 0)')
                        page.wait_for_timeout(150)
                        found += judge(page, (theme, size, address, *controls))
                    assert not found, '\n'.join(map(str, found))
                    if size[0] > 1000:
                        keyboard(page, base)
                    assert not page.wrong, page.wrong
            report(f'axe-core: {len(PLACES)} situazioni per due larghezze, tema {theme}, nessuna violazione')
    print('SUPERATA: accessibility')


if __name__ == '__main__':
    main()
