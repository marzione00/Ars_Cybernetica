"""The site without a network, on HTTPS: the copy kept by sw.js, its checks, the passage to a new release."""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import expect
from served import CHAPTERS, ROOT, chromium, report, serve, watched

NAMES = '() => caches.keys()'
# A new worker has been installed and waits for the old one to leave.
WAITING = """async () => {
  for (let i = 0; i < 200; i++) {
    const release = await navigator.serviceWorker.getRegistration();
    if (release.waiting) return true;
    // The browser may have looked for the release before it was there.
    if (i % 20 === 0 && !release.installing) await release.update().catch(() => {});
    await new Promise(yes => setTimeout(yes, 100));
  }
  throw Error('nessuna versione in attesa');
}"""


def wait_worker(page):
    page.evaluate('navigator.serviceWorker.ready.then(() => 1)')
    page.wait_for_function('navigator.serviceWorker.controller !== null', timeout=20000)


def main():
    with tempfile.TemporaryDirectory() as temp:
        # A copy of the project: the second part publishes a new release in it.
        copy = Path(temp) / 'progetto'
        shutil.copytree(ROOT, copy, ignore=shutil.ignore_patterns('.git', 'node_modules', '__pycache__'))
        with serve(copy / 'site', secure=True) as base, chromium() as context:
            page = watched(context, base)
            page.goto(base)
            wait_worker(page)
            count = page.evaluate(
                'async () => (await (await caches.open((await caches.keys())[0])).keys()).length'
            )
            context.set_offline(True)
            for address, selector in (
                ('', '.isle .count'),
                *((path + '/', '.figure .count') for path in CHAPTERS),
                ('lab.html', '.machine .results'),
                *((f'en/{path}/', '.figure .count') for path in CHAPTERS),
                ('gioco-della-vita.html', '.forms button'),
                ('atlante-delle-regole.html', '.chosen dd'),
                ('museo-dei-periodi.html', '.museum canvas'),
                ('duello.html', '.board'),
                ('lampade.html', '.cases .case'),
                ('pianeta.html', '.globe'),
                ('gioco.html', '.place'),
                ('isola.html', '.choice li'),
                ('lessico.html', '#search input'),
                ('crediti.html', '.licence'),
            ):
                page.goto(base + address)
                # A figure is prepared when it comes near the part of the page that is seen, and the benches above move it.
                page.wait_for_function(
                    """selector => {
                      document.querySelector('[data-figure]')?.scrollIntoView();
                      return document.querySelector(selector);
                    }""",
                    arg=selector,
                    polling=200,
                    timeout=20000,
                )
            report(f'senza rete: {count} file conservati alla prima visita, ogni pagina si apre')

            context.set_offline(False)
            page.evaluate("""async () => {
              const cache = await caches.open((await caches.keys())[0]);
              await cache.put(new URL('assets/chapters/chapters.mjs', location.origin + '/').href, new Response('window.__preso = 1;'));
              await cache.delete(new URL('assets/common/theme.css', location.origin + '/').href);
            }""")
            page.goto(base + 'lab.html')
            page.wait_for_selector('html[data-ready=true]')
            assert page.evaluate('window.__preso') is None
            report('copie: una modificata e una mancante vengono sostituite con quelle della versione')

            before = page.evaluate(NAMES)
            other = watched(context, base)
            other.goto(base)
            # The new release is prepared elsewhere and takes its place all at once, as on GitHub Pages.
            following = Path(temp) / 'seguente'
            shutil.copytree(copy, following)
            for command in (
                ['node', 'tools/version.mjs', '99.0.0'],
                ['node', 'tools/pages.mjs'],
                [sys.executable, 'tools/verify_release.py', '--refresh'],
            ):
                subprocess.run(command, cwd=following, check=True, capture_output=True)
            (copy / 'site').rename(Path(temp) / 'precedente')
            (following / 'site').rename(copy / 'site')
            page.evaluate(WAITING)
            page.reload()
            page.wait_for_selector('html[data-ready=true]')
            assert page.evaluate('navigator.serviceWorker.getRegistration().then(r => r.waiting !== null)')
            for one in (page, other):
                assert not one.wrong, one.wrong
                one.close()
            page = watched(context, base)
            page.wait_for_timeout(500)
            page.goto(base + 'crediti.html')
            expect(page.locator('main')).to_contain_text('versione 99.0.0')
            after = page.evaluate(NAMES)
            assert len(before) == len(after) == 1 and re.search(r'99\.0\.0$', after[0]), (before, after)
            assert not page.wrong, page.wrong
            report(
                'versione nuova: entra quando le pagine aperte sono state chiuse, e la copia vecchia sparisce'
            )
    print('SUPERATA: offline')


if __name__ == '__main__':
    main()
