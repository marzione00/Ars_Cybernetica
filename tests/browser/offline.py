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
    // The browser may have looked for the release while its files were being written: such a one is refused.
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
                ('', '.choices .cover svg'),
                *((path + '/', '.figure .count') for path in CHAPTERS),
                ('lab.html', '.machine .results'),
                *((f'en/{path}/', '.figure .count') for path in CHAPTERS),
                ('crediti.html', '.licence'),
            ):
                page.goto(base + address)
                expect(page.locator(selector).first).to_be_visible()
            report(f'senza rete: {count} file conservati alla prima visita, ogni pagina si apre')

            context.set_offline(False)
            page.evaluate("""async () => {
              const cache = await caches.open((await caches.keys())[0]);
              await cache.put(new URL('assets/book/chapters.mjs', location.origin + '/').href, new Response('window.__preso = 1;'));
              await cache.delete(new URL('assets/common/theme.css', location.origin + '/').href);
            }""")
            page.goto(base + 'lab.html')
            page.wait_for_selector('html[data-ready=true]')
            assert page.evaluate('window.__preso') is None
            report('copie: una modificata e una mancante vengono sostituite con quelle della versione')

            before = page.evaluate(NAMES)
            other = watched(context, base)
            other.goto(base)
            subprocess.run(['node', 'tools/version.mjs', '99.0.0'], cwd=copy, check=True, capture_output=True)
            subprocess.run(['node', 'tools/pages.mjs'], cwd=copy, check=True, capture_output=True)
            subprocess.run(
                [sys.executable, 'tools/verify_release.py', '--refresh'],
                cwd=copy,
                check=True,
                capture_output=True,
            )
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
