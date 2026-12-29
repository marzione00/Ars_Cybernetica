// The lexicon: every entry is complete in both languages, every way that it opens leads somewhere, every chapter has its
// own entries.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { CHAPTERS } from '../../site/assets/chapters/chapters.mjs';
import { BIOSPHERE } from '../../tools/lexicon/biosphere.mjs';
import { DEFENCE } from '../../tools/lexicon/defence.mjs';
import { ECOLOGY } from '../../tools/lexicon/ecology.mjs';
import { ENTRIES, entriesOf, letterOf } from '../../tools/lexicon/entries.mjs';
import { REGULATION } from '../../tools/lexicon/regulation.mjs';
import { SITE } from '../support/files.mjs';

const ALL = [...REGULATION, ...DEFENCE, ...ECOLOGY, ...BIOSPHERE];
const site = name => readFileSync(new URL(name, SITE), 'utf8');

test('ogni voce ha un nome, un significato e una corrispondenza nelle due lingue', () => {
  assert.equal(new Set(ALL.map(({ id }) => id)).size, ALL.length);
  for (const { id, term, about, elsewhere } of ALL) {
    assert.match(id, /^[a-z-]+$/);
    for (const pair of [term, about, elsewhere]) {
      assert.equal(pair.length, 2, id);
      for (const text of pair) assert.ok(text.trim() === text && text.length > 2, id);
    }
    for (const text of [...about, ...elsewhere]) assert.match(text, /[.]$/, id);
    assert.ok(about[0].length < 420, `${id}: troppo lunga`);
  }
  for (const language of [0, 1])
    assert.equal(new Set(ALL.map(({ term }) => term[language])).size, ALL.length, 'nomi ripetuti');
});

test('ogni rimando conduce a una sezione o a un’altra voce', () => {
  const ids = new Set(ALL.map(({ id }) => id));
  const sections = new Map();
  for (const { path } of CHAPTERS)
    for (const home of ['', 'en/']) sections.set(home + path, site(`${home}${path}/index.html`));
  for (const { id, see, near } of ALL) {
    assert.ok(see.length > 0 && near.length > 0, id);
    for (const one of near) assert.ok(ids.has(one) && one !== id, `${id} → ${one}`);
    for (const address of see) {
      const [path, anchor] = address.split('#');
      for (const home of ['', 'en/'])
        assert.ok(
          sections.get(home + path)?.includes(`<section id="${anchor}">`),
          `${id} → ${home}${address}`,
        );
    }
  }
});

test('le voci sono in ordine, e ogni capitolo ne ha alla fine l’elenco', () => {
  const letters = ENTRIES.map(letterOf);
  assert.deepEqual(letters, [...letters].sort());
  for (const { path } of CHAPTERS) {
    const own = entriesOf(path);
    assert.ok(own.length >= 2, `${path}: ${own.length}`);
    const text = site(path + '/index.html');
    for (const { id } of own) assert.ok(text.includes(`lessico.html#${id}"`), `${path} → ${id}`);
  }
  for (const [name, language] of [
    ['lessico.html', 0],
    ['en/lexicon.html', 1],
  ])
    for (const { id, term } of ALL) {
      const text = site(name);
      assert.ok(text.includes(`<article id="${id}"`) && text.includes(`<h3>${term[language]}</h3>`), id);
    }
});
