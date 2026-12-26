"""Attacks against the published pages, in Chromium.

Every scenario plays somebody who wants to run code in the page or to change what the site shows: a link, a program, a
page that frames this one, a changed file, another site of the same origin. Nothing leaves the local server.
"""

import shutil
import tempfile
from pathlib import Path
from urllib.parse import quote

from playwright.sync_api import expect
from served import SITE, chromium, ready, report, serve, watched

PAGES = ('', 'crediti.html', 'lab.html', 'proprio/', 'en/', 'en/credits.html', 'en/lab.html', 'en/proprio/')
TAKEN = 'window.__preso'
HOSTILE = [
    '__proto__',
    'constructor',
    'toString',
    '../../sw.js',
    '//esempio.invalid',
    'javascript:window.__preso=1',
    '<img src=x onerror=window.__preso=1>',
    '%00',
    '%E0%A4%A',
    '9' * 400,
    'x' * 5000,
]


def gate(context, base):
    """No text becomes code or markup, on any page."""
    for name in PAGES:
        page = context.new_page()
        page.goto(base + name)
        page.wait_for_timeout(300)
        # In a task of the page: the evaluations of the test itself are exempt from the policy.
        accepted = page.evaluate("""() => new Promise(yes => setTimeout(() => {
          const tries = {
            markup: () => document.body.insertAdjacentHTML('beforeend', '<img src=x onerror="window.__preso=1">'),
            inner: () => { document.createElement('div').innerHTML = '<b>1</b>'; },
            script: () => { document.createElement('script').textContent = 'window.__preso=2'; },
            remote: () => { document.createElement('script').src = 'data:text/javascript,window.__preso=3'; },
            evaluated: () => (0, eval)('window.__preso=4'),
            built: () => new Function('window.__preso=5')(),
            timer: () => setTimeout('window.__preso=6', 0),
            worker: () => new Worker('data:text/javascript,1'),
            blob: () => new Worker(URL.createObjectURL(new Blob(['1']))),
            own: () => new Worker(new URL('assets/common/theme.js', location.href)),
            policy: () => trustedTypes.createPolicy('altra', { createHTML: text => text }),
            again: () => trustedTypes.createPolicy('default', { createHTML: text => text }),
          };
          yes(Object.keys(tries).filter(name => { try { tries[name](); return true; } catch { return false; } }));
        }))""")
        assert not accepted, (name, accepted)
        page.wait_for_timeout(150)
        assert page.evaluate(TAKEN) is None, name
        page.close()
    report('testo: marcatura, script, valutazione, worker e nuove regole rifiutati in ogni pagina')


def links(context, base):
    """The address of a page is data, whatever it contains."""
    for value in HOSTILE:
        for where in (
            'capitolo={}',
            'capitolo=4&banco={}',
            'capitolo=4&esercizio={}',
            'capitolo=4#{}',
        ):
            page = context.new_page()
            page.on('dialog', lambda dialog: (_ for _ in ()).throw(AssertionError('finestra')))
            page.goto(base + 'lab.html?' + where.format(value))
            page.wait_for_selector('html[data-ready=true]', timeout=15000)
            assert page.evaluate(TAKEN) is None and page.url.startswith(base), (where, value)
            assert page.locator('#panel-examples h2').count(), (where, value)
            page.close()
    report(f'collegamenti: {len(HOSTILE)} valori ostili in quattro posizioni')


def programs(context, base):
    """A program received with a link is shown and not run; what it contains stays text, and it ends in any case."""
    page = watched(context, base)
    hostile = 'let S = strings(9, 8);\n// <img src=x onerror=window.__preso=1>\nshow "<svg onload=window.__preso=1>" size(S);\n'
    ready(page, base + 'lab.html#' + quote(hostile, safe=''))
    assert page.locator('textarea').input_value().startswith('let S =')
    assert not page.locator('.paint img, .paint svg, .machine img, .results th svg').count()
    heavy = [
        'let a = ' + '(' * 15000 + '1' + ')' * 15000 + ';',
        'let a = ' + '-' * 15000 + '1;',
        'let a = ' + '1^' * 15000 + '1;',
        'let S = strings(999999999, 32);',
        'let S = strings(5000, 16);\nlet D = mature(5000, S, 9);\nshow size(D);',
        'let S = strings(10000, 32);\nshow seen(S, S, 32);',
        'let a = 1;\n' * 5000,
        "state x = 1;\nx' = x * x;\nrun 1000000;",
    ]
    for text in heavy:
        # The text arrives at once, as when it is pasted: Chromium takes minutes to type thousands of lines.
        page.locator('textarea').evaluate(
            "(node, text) => { node.value = text; node.dispatchEvent(new Event('input')); }", text
        )
        page.click('#run')
        page.wait_for_timeout(100)
        assert page.evaluate('1 + 1', None) == 2
        assert page.locator('.machine .status').inner_text(), text[:40]
    assert page.evaluate(TAKEN) is None
    assert not page.wrong, page.wrong
    page.close()
    report('programmi: testo ostile inerte, calcoli senza misura fermati con un messaggio')


def frames(context, base):
    """The workshop refuses to work inside another page."""
    with tempfile.TemporaryDirectory() as temp:
        (Path(temp) / 'index.html').write_text(
            f'<iframe src="{base}lab.html" width="900" height="700"></iframe>'
        )
        with serve(temp) as other:
            page = context.new_page()
            page.goto(other)
            frame = page.frame_locator('iframe')
            expect(frame.locator('body')).to_have_text('Apri l’officina in una scheda propria.')
            page.close()
    report('cornici: dentro un’altra pagina l’officina non si avvia')


def changed(context):
    """A script that is not the one of the release does not start."""
    with tempfile.TemporaryDirectory() as temp:
        copy = Path(temp) / 'site'
        shutil.copytree(SITE, copy)
        target = copy / 'assets/lab/main.mjs'
        target.write_text('window.__preso = 1;\n' + target.read_text())
        with serve(copy) as base:
            page = context.new_page()
            page.goto(base + 'lab.html')
            page.wait_for_timeout(600)
            assert page.evaluate(TAKEN) is None
            assert page.locator('html[data-ready=true]').count() == 0
            page.close()
    report('integrità: uno script modificato viene rifiutato dal browser')


def main():
    with serve() as base, chromium() as context:
        gate(context, base)
        links(context, base)
        programs(context, base)
        frames(context, base)
        changed(context)
    print('SUPERATA: attacks')


if __name__ == '__main__':
    main()
