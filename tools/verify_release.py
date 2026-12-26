#!/usr/bin/env python3
"""Checks the published files against their fingerprints; --refresh writes them again after a reviewed change.

Three things carry a fingerprint, and all of them must agree with the files in site/:
- site/SHA256SUMS, every published file;
- in each page the integrity attributes of the scripts and of the style sheets, the import map with the modules that they
  import, and the policy, which admits that map and no other text;
- the table at the end of site/sw.js, for the files that the service worker keeps.

This is not a signature: it finds a file that has changed, not who changed it.
"""

import argparse
import base64
import hashlib
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parents[1] / 'site'
MANIFEST = SITE / 'SHA256SUMS'
WORKER = SITE / 'sw.js'
PAGES = sorted(SITE.rglob('*.html'))
RESOURCE = re.compile(r'<(?:script\b[^>]*?\bsrc|link rel="stylesheet" href)="([^"]+)"[^>]*>')
IMPORT_MAP = re.compile(r'<script type="importmap">(.*?)</script>', re.S)
MODULE = re.compile(r'"([^"]+\.mjs)": "[^"]*"')
ADMITTED = re.compile(r"'sha256-[^']*'")
TABLE = re.compile(r'const SUMS = \{.*?\};', re.S)


def path_of(file):
    return file.relative_to(SITE).as_posix()


def published():
    """Every file of the site, but for the manifest itself."""
    skipped = {'.git', '__pycache__', '.pytest_cache'}
    return sorted(
        file
        for file in SITE.rglob('*')
        if file.is_file() and file != MANIFEST and not skipped & set(file.relative_to(SITE).parts)
    )


def digest(file, name='sha256'):
    return hashlib.new(name, file.read_bytes())


def in_base64(value):
    return base64.b64encode(value.digest()).decode('ascii')


# ---- Pages
def with_integrity(page):
    """The text of a page, each script, module and style sheet with the fingerprint of its file."""

    def mark(found):
        tag = re.sub(r'\s+integrity="[^"]*"', '', found[0])
        return f'{tag[:-1]} integrity="{seal(found[1])}">'

    def seal(address):
        return 'sha384-' + in_base64(digest(page.parent / address, 'sha384'))

    text = RESOURCE.sub(mark, page.read_text(encoding='utf-8'))
    text = MODULE.sub(lambda found: f'"{found[1]}": "{seal(found[1])}"', text)
    (only,) = IMPORT_MAP.findall(text)
    return ADMITTED.sub(f"'sha256-{in_base64(hashlib.sha256(only.encode()))}'", text, count=1)


# ---- Service worker
def with_sums(worker):
    """The text of sw.js with the table of the files that it keeps: all of them, but for itself."""
    kept = [file for file in published() if file != WORKER]
    rows = ''.join(f"  '{path_of(file)}': '{in_base64(digest(file))}',\n" for file in kept)
    assert len(TABLE.findall(worker)) == 1
    return TABLE.sub(lambda _: 'const SUMS = {\n' + rows + '};', worker)


# ---- Manifest
def manifest():
    return ''.join(f'{digest(file).hexdigest()}  {path_of(file)}\n' for file in published())


def refresh():
    # In this order: the worker contains the pages, the manifest contains everything.
    for page in PAGES:
        page.write_text(with_integrity(page), encoding='utf-8')
    WORKER.write_text(with_sums(WORKER.read_text(encoding='utf-8')), encoding='utf-8')
    MANIFEST.write_text(manifest(), encoding='utf-8')


def problems():
    for page in PAGES:
        if with_integrity(page) != page.read_text(encoding='utf-8'):
            yield f'SRI non coerente: {path_of(page)}'
    worker = WORKER.read_text(encoding='utf-8')
    if with_sums(worker) != worker:
        yield 'Impronte di sw.js non aggiornate'
    written = MANIFEST.read_text(encoding='utf-8')
    if not re.fullmatch(r'(?:[a-f0-9]{64}  .+\n)+', written):
        yield 'Manifesto non valido'
    for line in sorted(set(written.splitlines()) ^ set(manifest().splitlines()), key=lambda row: row[66:]):
        yield f'DIFFERENZA: {line[66:]}'


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--refresh', action='store_true', help='riscrive le impronte')
    if parser.parse_args().refresh:
        refresh()
    found = list(problems())
    if found:
        print('\n'.join(dict.fromkeys(found)), file=sys.stderr)
        return 1
    texts = [page.read_text(encoding='utf-8') for page in PAGES]
    resources = sum(len(RESOURCE.findall(text)) + len(MODULE.findall(text)) for text in texts)
    print(f'PASS: SHA-256 di {len(published())} file e SRI di {resources} risorse locali coerenti')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
