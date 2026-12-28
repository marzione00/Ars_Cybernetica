// The chapters: the programs run, the exercises accept their solutions and refuse the rest, and the two languages have
// the same structure. The numbers quoted in the text are checked chapter by chapter, in chapter-05 and the others.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ENGLISH_FILES, FILES, manuscript, source } from '../support/manuscripts.mjs';
import { check } from '../../site/assets/chapters/check.mjs';
import { CHAPTERS, PARTS } from '../../site/assets/chapters/chapters.mjs';
import { blocksOf } from '../../site/assets/chapters/read.mjs';
import { NAMES, drawn } from '../../site/assets/figures/index.mjs';
import { mathMarkup } from '../../site/assets/common/math.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { WORK } from '../../site/assets/system/budget.mjs';
import { run, samples } from '../../site/assets/system/run.mjs';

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
  const files = CHAPTERS.map(({ number, path }) => `${String(number).padStart(2, '0')}-${path}.md`);
  assert.deepEqual(FILES, files);
  assert.deepEqual(ENGLISH_FILES, files);
  assert.equal(new Set(CHAPTERS.map(({ path }) => path)).size, CHAPTERS.length);
  for (const { part, title } of CHAPTERS) assert.ok(PARTS[part] && title.length === 2);
});
for (const file of FILES) {
  const [here, there] = LANGUAGES.map(lang => manuscript(lang, file));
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
      const chapter = manuscript(lang, file);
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
        assert.ok(NAMES.includes(name), `${name}: manca in figures/index.mjs`);
        assert.ok(text.length > 40, `${name}: la didascalia è troppo breve`);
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
test('ogni banco è abbastanza leggero per la curva, che ne calcola otto campioni per punto', () => {
  for (const file of FILES)
    for (const { name, text } of blocksOf(manuscript('it', file), 'bench')) {
      const program = compile(text);
      const times = program.chance ? 8 : 1;
      assert.equal(samples(program, { times, work: WORK }).length, times, `${file} ${name}`);
    }
});
test('ogni figura è disegnata in ciascuno dei suoi momenti', async () => {
  const { prepare } = await import('../../tools/dom.mjs');
  prepare('it');
  for (const name of NAMES) {
    const { scene, steps, show } = await drawn(name);
    scene.frame();
    // At the beginning a word is either hidden or strong enough to be read.
    if (steps) show(0, 1);
    const faint = [
      ...scene.node.toString().matchAll(/<g[^>]*opacity:\s*(0?\.\d+)[^>]*>(?:(?!<\/g>).)*<text[^>]*>[^<]+/g),
    ];
    assert.deepEqual(
      faint.map(([, opacity]) => opacity).filter(opacity => opacity > 0.01 && opacity < 0.7),
      [],
      name,
    );
    for (const k of steps?.keys() ?? [])
      for (const t of [0, 0.5, 1]) {
        show(k, t);
        assert.doesNotMatch(scene.node.toString(), /NaN|undefined|Infinity/, `${name} ${k}`);
      }
  }
});
test('nelle didascalie i numeri calcolati sono scritti come nel testo', async () => {
  const { prepare } = await import('../../tools/dom.mjs');
  prepare('it');
  const elided = '(8|8\\d|11|1)(,\\d+)?%'; // l’8%, l’11%, l’82,7%
  for (const name of NAMES) {
    const { steps = [] } = await drawn(name);
    for (const told of steps) {
      assert.doesNotMatch(told, /(^|[\s(])-\d/, `${name}: il segno meno si scrive «−»`);
      assert.doesNotMatch(
        told,
        new RegExp(`\\b(il|del|al|nel|dal|sul) ${elided}`),
        `${name}: manca l’elisione`,
      );
      assert.doesNotMatch(told, new RegExp(`l’(?!${elided})\\d`), `${name}: l’elisione è di troppo`);
      assert.doesNotMatch(
        told,
        /(?<![\d.,])(?![01]+\b|1[5-9]|20)\d{4}(?![\d,])/,
        `${name}: le migliaia vogliono il punto`,
      );
    }
  }
});

// ---- The numbers written in the chapters
