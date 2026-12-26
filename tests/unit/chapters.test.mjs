// The chapters: the programs run, the exercises accept their solutions and refuse the rest, the numbers of the text are
// those that the programs give, and the two languages have the same structure.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ENGLISH_FILES, FILES, book, source } from '../support/books.mjs';
import { check } from '../../site/assets/book/check.mjs';
import { CHAPTERS, PARTS } from '../../site/assets/book/chapters.mjs';
import { blocksOf } from '../../site/assets/book/read.mjs';
import { NAMES, drawn } from '../../site/assets/figures/index.mjs';
import { candidates } from '../../site/assets/figures/immunity/cost.mjs';
import { ALTERED, USUAL, strange } from '../../site/assets/figures/immunity/window.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { run, samples, summary } from '../../site/assets/system/run.mjs';

const LANGUAGES = ['it', 'en'];
const programs = chapter => [
  ...blocksOf(chapter, 'bench').map(({ name, text }) => [name, text]),
  ...blocksOf(chapter, 'exercise').flatMap(({ id, start, solution }) =>
    start
      ? [
          [id, start],
          [id, solution],
        ]
      : [],
  ),
];
/** The instructions, without comments; the texts between quotation marks change with the language. */
const statements = text =>
  text
    .replace(/\/\/[^\n]*/g, '')
    .replace(/"[^"]*"/g, '""')
    .replace(/\n\s*\n/g, '\n');

test('l’elenco dei capitoli e i manoscritti si corrispondono', () => {
  assert.deepEqual(
    CHAPTERS.map(({ number }) => number),
    CHAPTERS.map((_, i) => i + 1),
  );
  const ready = CHAPTERS.filter(one => one.ready).map(
    ({ number, path }) => `${String(number).padStart(2, '0')}-${path}.md`,
  );
  assert.deepEqual(FILES, ready);
  assert.deepEqual(ENGLISH_FILES, ready);
  assert.equal(new Set(CHAPTERS.map(({ path }) => path)).size, CHAPTERS.length);
  for (const { part, title } of CHAPTERS) assert.ok(PARTS[part] && title.length === 2);
});
for (const file of FILES) {
  const [here, there] = LANGUAGES.map(lang => book(lang, file));
  test(`${file}: le due lingue hanno la stessa struttura`, () => {
    const shape = chapter =>
      chapter.sections.map(({ id, blocks }) => [
        id,
        ...blocks.map(({ kind, name, view, id: own, depth, hints, wrong, answer, text }) => [
          kind,
          name,
          view,
          own,
          depth,
          hints?.length,
          wrong?.length,
          Boolean(answer),
          kind === 'text' ? text.split(/\n\n+/).length : 0,
        ]),
      ]);
    assert.deepEqual(shape(there), shape(here));
    assert.equal(there.copertina, here.copertina);
    assert.deepEqual(
      programs(there).map(([, text]) => statements(text)),
      programs(here).map(([, text]) => statements(text)),
    );
  });
  test(`${file}: ogni programma si esegue e ogni esercizio distingue le risposte`, () => {
    for (const lang of LANGUAGES) {
      const chapter = book(lang, file);
      for (const [name, text] of programs(chapter))
        assert.ok(run(compile(text)).shown.length, `${lang} ${name}`);
      const names = blocksOf(chapter, 'bench').map(({ name }) => name);
      assert.equal(new Set(names).size, names.length);
      const exercises = blocksOf(chapter, 'exercise');
      assert.equal(exercises.length, 4, 'quattro esercizi');
      for (const one of exercises) {
        assert.ok(one.hints.length, one.id);
        if (!one.start) {
          assert.ok(one.answer.length > 80, one.id);
          continue;
        }
        assert.ok(check(one.solution, one).passed, one.id);
        for (const wrong of [one.start, ...one.wrong]) assert.ok(!check(wrong, one).passed, one.id);
        assert.ok(one.wrong.length, one.id);
      }
    }
  });
  test(`${file}: le figure esistono e le formule si leggono`, () => {
    for (const chapter of [here, there]) {
      for (const { name, text } of blocksOf(chapter, 'figure')) {
        assert.ok(NAMES.includes(name), name);
        assert.ok(text.length > 40, name);
      }
      assert.ok(NAMES.includes(chapter.copertina));
    }
    for (const lang of LANGUAGES)
      for (const [, block, inline] of source(lang, file).matchAll(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/g)) {
        const made = mathMarkup(block ?? inline);
        assert.ok(made.startsWith('<math') && !made.includes('\\'), block ?? inline);
      }
  });
}
test('ogni figura è disegnata in ciascuno dei suoi momenti', async () => {
  const { prepare } = await import('../../tools/dom.mjs');
  prepare('it');
  for (const name of NAMES) {
    const { scene, steps, show } = await drawn(name);
    scene.frame();
    for (const k of steps?.keys() ?? [])
      for (const t of [0, 0.5, 1]) {
        show(k, t);
        assert.doesNotMatch(scene.node.toString(), /NaN|undefined|Infinity/, `${name} ${k}`);
      }
  }
});

// ---- The numbers written in the chapters
const bench = name => blocksOf(book('it', '04-proprio.md'), 'bench').find(one => one.name === name).text;
const shown = (name, params = {}) =>
  run(compile(bench(name)), { params: new Map(Object.entries(params)) }).shown.map(({ value }) => value);
const means = (name, params = {}) =>
  summary(samples(compile(bench(name)), { params: new Map(Object.entries(params)), times: 30, work: 1e9 }));
const says = (...numbers) => {
  const text = source('it', '04-proprio.md');
  for (const number of numbers) assert.ok(text.includes(number), number);
};
test('capitolo 4: il repertorio di Darwin I', () => {
  assert.equal(shown('darwin')[0], 0.4175);
  const [{ mean, least, most }] = means('darwin');
  assert.deepEqual(
    [mean, least, most].map(value => Math.round(value * 1000) / 1000),
    [0.429, 0.368, 0.493],
  );
  assert.ok(means('darwin', { m: 26 })[0].mean > 0.92);
  says('41,8%', '42,9%', '36,8 e il 49,3%', '93%');
});
test('capitolo 4: la selezione sull’Anfitrite', () => {
  assert.deepEqual(shown('selezione'), [0.979, 0, 1218]);
  const { mean, least, most } = means('selezione')[2];
  assert.deepEqual([Math.round(mean), least, most], [1299, 1186, 1417]);
  const coverage = [7, 8, 9, 10].map(r => shown('selezione', { r })[0]);
  assert.ok(coverage[0] < coverage[1] && coverage[1] > coverage[2] && coverage[2] > coverage[3]);
  assert.equal(Math.round(400 / (251 / 256) ** 60), 1306);
  says('1.218 schede', 'ricevute 818', 'riconosciute 979', '1.306', '1.299', '1.186 e 1.417');
});
test('capitolo 4: lacune, aggiornamento, chiamate di sistema, costo', () => {
  assert.equal(shown('lacune')[0], 258);
  assert.equal(shown('lacune', { r: 6 })[0], 22729);
  assert.equal(shown('aggiornamento')[0] * 60, 45);
  const { all, unknown } = strange(ALTERED);
  assert.deepEqual([all.length, unknown.length, strange(USUAL).unknown.length], [18, 4, 0]);
  assert.equal(Math.round(candidates(128)), 33572);
  assert.equal(Math.round(400 / (251 / 256) ** 200 / 100) * 100, 20700);
  says('sono 258', '22.729', 'quarantacinque volte', '20.700');
});
