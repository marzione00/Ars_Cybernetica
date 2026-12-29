// How the modules of the site hold together: every import finds its file and its name, every export serves someone, and
// the parts depend on each other in one direction only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { parse } from 'acorn';
import { full } from 'acorn-walk';
import { ROOT, SITE } from '../support/files.mjs';

const modulesOf = (folder, base) =>
  readdirSync(new URL(folder, base), { recursive: true })
    .filter(name => name.endsWith('.mjs'))
    .map(name => new URL(folder + name.replaceAll('\\', '/'), base).href)
    .sort();
const site = modulesOf('assets/', SITE);
const others = [...modulesOf('tests/', ROOT), ...modulesOf('tools/', ROOT)];
const short = url => url.slice(ROOT.href.length).replace('site/assets/', '');
const target = (url, from) => new URL(from, url).href;

/** The names of a declaration, those of an array included. */
const declared = declaration =>
  (declaration?.declarations ?? (declaration ? [declaration] : [])).flatMap(({ id }) =>
    (id.elements ?? [id]).map(({ name }) => name),
  );
const known = new Map();
function about(url) {
  if (known.has(url)) return known.get(url);
  const exported = new Set();
  const imported = [];
  const tree = parse(readFileSync(new URL(url), 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' });
  for (const node of tree.body) {
    if (node.type === 'ExportDefaultDeclaration') exported.add('default');
    if (node.type === 'ExportNamedDeclaration') {
      for (const { exported: name } of node.specifiers) exported.add(name.name);
      for (const name of declared(node.declaration)) exported.add(name);
    }
    if (node.type !== 'ImportDeclaration' && !(node.type.startsWith('Export') && node.source)) continue;
    const names = node.specifiers.map(item =>
      item.type === 'ImportDefaultSpecifier' ? 'default' : (item.imported ?? item.local)?.name,
    );
    imported.push([
      node.source.value,
      node.specifiers[0]?.type === 'ImportNamespaceSpecifier' ? ['*'] : names,
    ]);
  }
  full(tree, node => {
    if (node.type === 'ImportExpression' && node.source.type === 'Literal')
      imported.push([node.source.value, ['*']]);
  });
  known.set(url, { exported, imported });
  return known.get(url);
}

test('ogni importazione trova il proprio modulo e i nomi che chiede', () => {
  for (const url of [...site, ...others])
    for (const [from, names] of about(url).imported) {
      if (!from.startsWith('.')) continue;
      const found = target(url, from);
      assert.ok(existsSync(new URL(found)), short(url) + ' → ' + from);
      if (!found.endsWith('.mjs')) continue;
      for (const name of names)
        if (name !== '*') assert.ok(about(found).exported.has(name), `${short(url)} → ${from}: ${name}`);
    }
});
test('ogni nome esportato serve a un altro modulo del sito o a una prova', () => {
  const used = new Set();
  for (const url of [...site, ...others])
    for (const [from, names] of about(url).imported)
      if (from.startsWith('.')) for (const name of names) used.add(target(url, from) + '#' + name);
  // figures/index.mjs loads a figure by its name; every one has figure().
  const left = site.flatMap(url =>
    used.has(url + '#*')
      ? []
      : [...about(url).exported]
          .filter(name => !used.has(url + '#' + name))
          .map(name => short(url) + ' ' + name),
  );
  assert.deepEqual(left, []);
});
// What is shared knows nobody, and the calculations do not know the page that shows them.
test('le parti del sito dipendono l’una dall’altra in una sola direzione', () => {
  const ORDER = [
    'common',
    'system',
    'figures',
    'machine',
    'chapters',
    'lab',
    'play',
    'relief',
    'life',
    'duel',
    'lamps',
    'planet',
    'game',
    'insula',
    'lexicon',
    'home',
  ];
  for (const url of site)
    for (const [from] of about(url).imported) {
      if (!from.startsWith('.')) continue;
      const [part, other] = [short(url), short(target(url, from))].map(name => name.split('/')[0]);
      assert.ok(ORDER.includes(part), `${part} non è nell’ordine`);
      assert.ok(ORDER.indexOf(other) <= ORDER.indexOf(part) && other !== 'home', short(url) + ' → ' + from);
    }
});
