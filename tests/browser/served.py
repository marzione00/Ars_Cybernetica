"""The site as it is published, and a browser to open it: what every suite needs."""

import os
import shutil
import ssl
import subprocess
import tempfile
import threading
from contextlib import contextmanager, suppress
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
# The chapters that are published, by the folder of their page, and every page of the site.
CHAPTERS = sorted(page.parent.name for page in SITE.glob('*/index.html') if page.parent.name != 'en')
PAGES = sorted(page.relative_to(SITE).as_posix().removesuffix('index.html') for page in SITE.rglob('*.html'))


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def copyfile(self, source, outputfile):
        # A page that is left while its files arrive closes the connection.
        with suppress(ConnectionError):
            super().copyfile(source, outputfile)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


@contextmanager
def serve(folder=SITE, handler=Quiet, secure=False):
    """The address of a local server; with «secure», HTTPS with a certificate made for the occasion."""
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(handler, directory=str(folder)))
    with tempfile.TemporaryDirectory() as temp:
        if secure:
            cert, key = Path(temp) / 'cert.pem', Path(temp) / 'key.pem'
            command = [
                'openssl',
                'req',
                '-x509',
                '-newkey',
                'rsa:2048',
                '-nodes',
                '-days',
                '1',
                '-subj',
                '/CN=localhost',
            ]
            command += ['-addext', 'subjectAltName=IP:127.0.0.1', '-keyout', str(key), '-out', str(cert)]
            subprocess.run(command, check=True, capture_output=True)
            wrapper = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            wrapper.load_cert_chain(cert, key)
            server.socket = wrapper.wrap_socket(server.socket, server_side=True)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f'{"https" if secure else "http"}://127.0.0.1:{server.server_port}/'
        finally:
            server.shutdown()


@contextmanager
def chromium(**options):
    """A new context of Chromium. CHROMIUM selects the executable."""
    with sync_playwright() as playwright:
        found = os.environ.get('CHROMIUM') or shutil.which('chromium')
        arguments = ['--disable-dev-shm-usage', '--ignore-certificate-errors']
        if hasattr(os, 'geteuid') and os.geteuid() == 0:
            arguments.append('--no-sandbox')
        browser = playwright.chromium.launch(executable_path=found, args=arguments)
        options = {'viewport': {'width': 1440, 'height': 900}, 'locale': 'it-IT', **options}
        yield browser.new_context(ignore_https_errors=True, **options)
        browser.close()


def watched(context, base):
    """A page that remembers what went wrong in it and every address outside the site."""
    page = context.new_page()
    page.wrong = []
    page.on('pageerror', lambda error: page.wrong.append(str(error)))
    # The driver of the graphics card complains of its own slowness when a picture is read: it is no fault of the page.
    page.on(
        'console',
        lambda m: (
            page.wrong.append(m.text)
            if m.type in ('error', 'warning') and 'GL Driver Message' not in m.text
            else None
        ),
    )
    page.on(
        'request',
        lambda r: (
            None if r.url.startswith((base, 'data:', 'blob:')) else page.wrong.append('fuori: ' + r.url)
        ),
    )
    return page


def ready(page, address):
    """Opens a page and waits until its parts are connected."""
    page.goto(address)
    page.wait_for_selector('html[data-ready=true]', timeout=15000)


def walk(page):
    """Scrolls to the end, so that every figure and every bench is prepared: each place is seen for two frames."""
    page.evaluate("""async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        scrollTo(0, y);
        for (let k = 0; k < 2; k++) await new Promise(requestAnimationFrame);
        await new Promise(yes => setTimeout(yes, 10));
      }
    }""")
    page.wait_for_function("!document.querySelector('.bench .still')", timeout=40000)


def report(text):
    print('PASS ' + text, flush=True)
