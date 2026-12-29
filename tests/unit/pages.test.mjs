// The pages that the site publishes: the same author and licence everywhere, the same strict policy, and no other
// document. Everything outside site/ stays in the repository.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'acorn';
import { full } from 'acorn-walk';
import { ROOT, SITE, read } from '../support/files.mjs';
import { written } from '../../tools/version.mjs';
import { CHAPTERS } from '../../site/assets/chapters/chapters.mjs';

const chapters = CHAPTERS.map(({ path }) => path + '/index.html');
const PAIRS = [
  ['index.html', 'en/index.html'],
  ['lab.html', 'en/lab.html'],
  ['gioco-della-vita.html', 'en/game-of-life.html'],
  ['atlante-delle-regole.html', 'en/atlas-of-rules.html'],
  ['museo-dei-periodi.html', 'en/museum-of-periods.html'],
  ['duello.html', 'en/duel.html'],
  ['lampade.html', 'en/lamps.html'],
  ['pianeta.html', 'en/planet.html'],
  ['gioco.html', 'en/game.html'],
  ['isola.html', 'en/island.html'],
  ['lessico.html', 'en/lexicon.html'],
  ['crediti.html', 'en/credits.html'],
  ...chapters.map(name => [name, 'en/' + name]),
];
const PAGES = PAIRS.flat().sort();
const inEnglish = page => page.startsWith('en/');
const SKIPPED = new Set(['.git', '__pycache__', '.ruff_cache', 'node_modules']);
/** What a module imports: { from, names, dynamic }; a figure is imported when a page shows it, and has its name. */
const importsOf = url => {
  const text = readFileSync(new URL(url), 'utf8');
  const fixed = [...text.matchAll(/ from '(\.[^']+)';/g)].map(([, from]) => ({
    from,
    names: [],
    dynamic: false,
  }));
  const later = [...text.matchAll(/(\w+): \(\) => import\('([^']+)'\)/g)];
  return [...fixed, ...later.map(([, name, from]) => ({ from, names: [name], dynamic: true }))];
};
const files = (root, folder = '') =>
  readdirSync(new URL(folder || '.', root), { withFileTypes: true })
    .filter(item => !SKIPPED.has(item.name))
    .flatMap(item => (item.isDirectory() ? files(root, folder + item.name + '/') : [folder + item.name]))
    .sort();
const all = files(SITE);
const project = files(ROOT);
const POLICY =
  "default-src 'none'; script-src 'self' 'sha256-…'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types default";

test('nessun documento oltre alle pagine previste nelle due lingue', () => {
  assert.deepEqual(
    all.filter(name => /\.(?:x?html?|xht|xml|mht|svgz|pdf|swf)$/i.test(name)),
    PAGES,
  );
  for (const name of all.filter(name => name.endsWith('.svg')))
    assert.doesNotMatch(
      read(name),
      /<script|\son\w+\s*=|<foreignObject|javascript:|https?:\/\/(?!www\.w3\.org)/i,
      name,
    );
});
test('ogni pagina ha la stessa politica, la più stretta che le basta', () => {
  for (const page of PAGES) {
    const html = read(page);
    const [, policy] = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(html);
    assert.equal(policy.replace(/'sha256-[^']+'/, "'sha256-…'"), POLICY, page);
    assert.ok(
      html.indexOf('Content-Security-Policy') < html.search(/<(?:script|link|style)\b/),
      page + ': la politica precede ogni risorsa',
    );
    assert.match(html, /<meta name="referrer" content="no-referrer">/, page);
    assert.doesNotMatch(html, /<style\b|\sstyle=|\son\w+=|<iframe|<object|<embed|<base\b/i, page);
    assert.match(
      /<script\b[^>]*>/.exec(html)[0],
      /assets\/common\/guard\.js"/,
      page + ': guard.js è il primo script',
    );
    for (const [, address] of html.matchAll(
      /<(?:script|link rel="(?:stylesheet|icon|manifest|apple-touch-icon)"|img)\b[^>]*?\b(?:src|href)="([^"]+)"/g,
    ))
      assert.doesNotMatch(address, /^(?:[a-z]+:|\/\/)/i, page + ': ' + address);
    // The only script in the text is the map of the modules, which the policy admits by its fingerprint.
    const [inside, ...others] = [...html.matchAll(/<script\b([^>]*)>([^<]+)</g)];
    assert.deepEqual([inside[1], others], [' type="importmap"', []], page);
    const print = createHash('sha256').update(inside[2]).digest('base64');
    assert.ok(policy.includes(`'sha256-${print}'`), page + ': impronta della mappa');
    for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g))
      assert.match(tag, /rel="[^"]*noopener/, page);
    for (const [, address] of html.matchAll(/\b(?:src|href)="(?![a-z]+:|#)([^"#?]+)/g))
      assert.ok(
        existsSync(new URL(address.replace(/\/$/, '/index.html'), new URL(page, SITE))),
        page + ': ' + address,
      );
  }
});
test('ogni modulo che una pagina carica ha la propria impronta', () => {
  for (const page of PAGES) {
    const html = read(page);
    const folder = new URL(page, SITE);
    const { integrity } = JSON.parse(/<script type="importmap">([^<]+)</.exec(html)[1]);
    const sealed = new Map(
      Object.entries(integrity).map(([name, print]) => [new URL(name, folder).href, print]),
    );
    const figures = new Set([...html.matchAll(/data-figure="(\w+)"/g)].map(([, name]) => name));
    const needed = new Set();
    const follow = url => {
      if (needed.has(url)) return;
      needed.add(url);
      for (const { from, names, dynamic } of importsOf(url))
        if (!dynamic || names.some(name => figures.has(name))) follow(new URL(from, url).href);
    };
    for (const [, address] of html.matchAll(/<script type="module" src="([^"]+)"/g))
      follow(new URL(address, folder).href);
    assert.deepEqual([...sealed.keys()].sort(), [...needed].sort(), page);
    for (const [url, print] of sealed)
      assert.equal(
        print,
        'sha384-' +
          createHash('sha384')
            .update(readFileSync(new URL(url)))
            .digest('base64'),
        url,
      );
  }
});
test('ogni classe dei fogli di stile serve a qualcosa', () => {
  // The words of the strings and of the templates; what is only in a comment, or the name of a variable, does not count.
  const words = new Set();
  const learn = text => (text.match(/[A-Za-z][\w-]*/g) ?? []).forEach(word => words.add(word));
  const sources = [
    ...all.filter(name => /\.m?js$/.test(name) && !name.endsWith('texts-en.mjs')),
    ...readdirSync(new URL('tools/pages/', ROOT)).map(name => 'tools/pages/' + name),
  ];
  for (const name of sources)
    full(parse(read(name), { ecmaVersion: 'latest', sourceType: 'module' }), node => {
      if (node.type === 'Literal' && typeof node.value === 'string') learn(node.value);
      if (node.type === 'TemplateElement') learn(node.value.raw);
    });
  const made = one => /^(?:k|basin)-/.test(one); // from the kind of a word, in chapters/colours.mjs, and from a number
  for (const name of all.filter(name => name.endsWith('.css')))
    for (const [, selector] of read(name)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .matchAll(/([^{}]+)\{/g))
      for (const [, one] of selector.matchAll(/[.#]([a-zA-Z][\w-]*)/g))
        assert.ok(words.has(one) || made(one), `${name}: ${one}`);
});
test('nessun dato riservato e nessun indirizzo inatteso nel codice', () => {
  const secret =
    /gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[baprs]-[\w-]{10,}|AIza[\w-]{35}|sk-[A-Za-z0-9]{32,}/;
  for (const name of project.filter(name =>
    /\.(?:mjs|js|py|json|md|html|css|yml|toml|cff|webmanifest)$/.test(name),
  ))
    assert.doesNotMatch(read(name), secret, name);
  for (const name of all.filter(name => /^(?:assets\/.*|sw)\.m?js$/.test(name)))
    for (const [address] of read(name).matchAll(/https?:\/\/[\w.-]+[^\s'"`)]*/g))
      assert.match(
        address,
        // The two origins at the end are the author's site: assets/common/portal.mjs.
        /^https?:\/\/(?:www\.w3\.org|marzione00\.github\.io|github\.com\/marzione00)\/|^https:\/\/(?:marzione00\.github\.io|www\.mdctopologicalmanifolds\.it)$/,
        name,
      );
});
test('nel codice del sito nessun testo diventa marcatura o programma', () => {
  for (const name of all.filter(name => /\.m?js$/.test(name)))
    assert.doesNotMatch(
      read(name),
      /\b(?:innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function)\b/,
      name,
    );
});
test('autore e licenza sono gli stessi in ogni pagina e in ogni documento', () => {
  for (const page of PAGES) {
    const html = read(page);
    const foot = /<footer class="signature[^"]*">([\s\S]*?)<\/footer>/.exec(html);
    assert.match(
      foot[1].replace(/<[^>]+>/g, ''),
      inEnglish(page)
        ? /^\s*Marzio De Corato · Licence CC BY-NC-SA 4\.0/
        : /^\s*Marzio De Corato · Licenza CC BY-NC-SA 4\.0/,
      page,
    );
    assert.match(html, /<meta name="author" content="Marzio De Corato">/, page);
    assert.match(
      html,
      /<link rel="license" href="https:\/\/creativecommons\.org\/licenses\/by-nc-sa\/4\.0\/">/,
      page,
    );
  }
  assert.match(read('LICENSE'), /^Attribution-NonCommercial-ShareAlike 4\.0 International/);
  for (const name of ['docs/licenza.md', 'README.md', 'crediti.html'])
    assert.match(read(name), /CC BY-NC-SA 4\.0/, name);
  assert.match(read('CITATION.cff'), /license: CC-BY-NC-SA-4\.0/);
  for (const [, id] of read('REUSE.toml').matchAll(/SPDX-License-Identifier = "([^"]+)"/g))
    assert.ok(existsSync(new URL('LICENSES/' + id + '.txt', ROOT)), id);
});
test('Ars Cybernetica è un percorso, e i programmi si scrivono nella fucina', () => {
  // «Libro» is said of the works that are cited, «officina» of the factories in the story: docs/stile.md.
  const old =
    /quest[oi] libr[oi]|libro online|th(?:is|e) book has|this book|online book|nell’officina|in the workshop/i;
  for (const page of PAGES) assert.doesNotMatch(read(page), old, page);
});

test('ogni pagina porta alla stessa pagina nell’altra lingua', () => {
  const at = (address, from) =>
    new URL(address, 'https://lab.example/sito/' + from).pathname.replace(/index\.html$/, '');
  for (const [page, target] of PAIRS) {
    const [here, there] = [page, target].map(name => {
      const html = read(name);
      return [
        /<link rel="alternate" hreflang="it" href="([^"]+)">\s*<link rel="alternate" hreflang="en" href="([^"]+)">/
          .exec(html)
          .slice(1)
          .map(address => at(address, name)),
        at(/<a class="tongue" id="tongue" href="([^"]+)"/.exec(html)[1], name),
      ];
    });
    assert.deepEqual(here[0], [at(page, ''), at(target, '')], page);
    assert.deepEqual(there[0], here[0], page);
    assert.deepEqual([here[1], there[1]], [at(target, ''), at(page, '')], page);
    assert.match(read(page), /^<!doctype html>\n<html lang="it">/);
    assert.match(read(target), /^<!doctype html>\n<html lang="en">/);
  }
});
test('le pagine sono quelle ricavate dai manoscritti', () => {
  const tool = fileURLToPath(new URL('tools/pages.mjs', ROOT));
  const { status, stderr } = spawnSync(process.execPath, [tool, '--check'], { encoding: 'utf8' });
  assert.equal(status, 0, stderr + ' node tools/pages.mjs');
});
test('un capitolo si legge per intero senza JavaScript', () => {
  for (const name of chapters)
    for (const page of [name, 'en/' + name]) {
      const html = read(page);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
      assert.equal(new Set(ids).size, ids.length, page + ': un nome ripetuto');
      for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), page + ' #' + id);
      assert.equal(
        html.match(/data-figure="/g).length,
        html.match(/<figure class="figure"[\s\S]*?<svg/g).length,
        page,
      );
      assert.ok(!/```|\{\{|\$[^$\n]+\$/.test(html.replace(/data-program="[^"]*"/g, '')), page);
    }
});
// What the project says about itself: links between the documents lead somewhere, and the site is only site/.
test('ogni collegamento fra i documenti porta a un file che esiste', () => {
  for (const name of project.filter(name => /^(?:README\.md|\.github\/.*\.md|docs\/.*\.md)$/.test(name)))
    for (const [, address] of read(name)
      .replace(/```[\s\S]*?```/g, '')
      .matchAll(/\]\((?![a-z]+:|#)([^)#]+)/g))
      assert.ok(existsSync(new URL(address, new URL(name, ROOT))), name + ': ' + address);
  // Every tool, folder and document that a text names.
  for (const name of project.filter(
    name => (name.endsWith('.md') && !name.startsWith('docs/fonti/')) || /^site\/assets\/.*\.mjs$/.test(name),
  ))
    for (const [address] of read(name).matchAll(
      /\b(?:docs|tools|tests)\/[\w./-]+\.(?:md|mjs|py|txt|json)\b/g,
    ))
      assert.ok(existsSync(new URL(address, ROOT)), name + ': ' + address);
  assert.match(read('.github/workflows/pubblica.yml'), /path: site\n/);
  assert.deepEqual(
    readdirSync(ROOT)
      .filter(name => !SKIPPED.has(name))
      .sort(),
    [
      '.editorconfig',
      '.gitattributes',
      '.github',
      '.gitignore',
      '.prettierignore',
      '.prettierrc.json',
      'CITATION.cff',
      'LICENSE',
      'LICENSES',
      'README.md',
      'REUSE.toml',
      'docs',
      'eslint.config.mjs',
      'package-lock.json',
      'package.json',
      'pyproject.toml',
      'site',
      'tests',
      'tools',
    ],
  );
});
test('il numero di versione è lo stesso in ogni file', () => {
  const [[, version], ...others] = written();
  for (const [file, number] of others)
    assert.equal(number, version, file + ': node tools/version.mjs ' + version);
  assert.ok(read('docs/cronologia.md').includes(`\n## ${version}\n`), 'manca la voce nella cronologia');
});
