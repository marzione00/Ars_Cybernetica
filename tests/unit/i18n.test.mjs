// The site in two languages: every text of the code has its translation, and nothing Italian is left in
// the English pages. That the chapters have the same structure is checked by chapters.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SITE, read } from '../support/files.mjs';
import { ITALIAN } from '../support/italian.mjs';
import texts from '../../site/assets/common/texts-en.mjs';
import { marked, modules } from '../../tools/translations.mjs';

const holes = text =>
  [...text.matchAll(/\{(\d+)\}/g)]
    .map(match => match[1])
    .sort()
    .join();
test('ogni testo del codice ha la sua traduzione', () => {
  const used = new Set();
  const missing = [];
  for (const name of modules())
    for (const text of marked(read('assets/' + name))) {
      used.add(text);
      if (!Object.hasOwn(texts, text)) missing.push(name + ': ' + JSON.stringify(text));
    }
  assert.deepEqual(missing, [], 'aggiungere a assets/common/texts-en.mjs, poi node tools/translations.mjs');
  assert.ok(used.size > 200);
  for (const [italian, english] of Object.entries(texts)) {
    assert.equal(holes(english), holes(italian), italian);
    assert.doesNotMatch(english, ITALIAN, italian);
    assert.doesNotMatch(english, /[«»—]/, italian);
  }
  assert.deepEqual(
    Object.keys(texts).filter(text => !used.has(text)),
    [],
    'traduzioni che nessuno usa',
  );
});

const NAMES = readdirSync(new URL('en/', SITE), { recursive: true })
  .map(name => 'en/' + name)
  .concat(readdirSync(new URL('content/en/', SITE), { recursive: true }).map(name => 'content/en/' + name))
  .filter(name => /\.(?:html|md)$/.test(name));
test('nelle pagine in inglese non resta testo italiano', () => {
  const left = [];
  for (const name of NAMES)
    read(name)
      .split('\n')
      .forEach((line, i) => {
        const text = line
          .replace(/^copertina: .*|^(?:sottotitolo|apertura): /, '')
          .replace(/^```.*/, '')
          .replace(/<a class="tongue".*/g, '')
          .replace(/<[^>]*>/g, ' ');
        if (ITALIAN.test(text) || /[«»—]|[A-Za-z][àèìòù](?!\p{L})/u.test(text))
          left.push(`${name}:${i + 1} ${line.trim()}`);
      });
  assert.deepEqual(left, []);
});
