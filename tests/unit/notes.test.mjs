// The comments of the programs: every program of a chapter says what it does and explains each of its
// instructions.
import test from 'node:test';
import assert from 'node:assert/strict';
import { FILES, manuscript } from '../support/manuscripts.mjs';
import { explained, fit, rows } from '../../site/assets/chapters/notes.mjs';
import { blocksOf } from '../../site/assets/chapters/read.mjs';

const PROGRAM =
  '// Prepara due insiemi.\n// Poi li confronta.\n\n// Il primo.\nlet S = strings(9, 8);\nlet T = strings(9, 8); // il secondo\n// Confronta\n// entrambi.\nshow seen(S, T, 4);\n';

test('un commento riguarda il codice che lo segue, fino al successivo', () => {
  const parts = explained(PROGRAM);
  assert.deepEqual(
    parts.map(({ notes }) => notes),
    [['Prepara due insiemi.', 'Poi li confronta.'], ['Il primo.'], ['Confronta', 'entrambi.']],
  );
  assert.deepEqual(
    parts.map(({ code }) => code),
    [[], ['let S = strings(9, 8);', 'let T = strings(9, 8); // il secondo'], ['show seen(S, T, 4);']],
  );
});
test('i commenti lunghi seguono la larghezza dell’editor e il codice non cambia', () => {
  const long =
    '  // Una spiegazione abbastanza lunga da non stare in una riga sola dello schermo di un telefono.\n  show "quota" seen(D, X, 8); // resta qui anche se questa riga è più lunga della misura richiesta\n';
  const lines = fit(long, 40).split('\n');
  assert.ok(lines.slice(0, -2).every(line => line.length <= 40 && line.startsWith('  // ')));
  assert.equal(lines.at(-2), long.split('\n')[1]);
  assert.equal(fit(long, 400), long);
  assert.equal(explained(fit(long, 40))[0].notes.join(' '), explained(long)[0].notes[0]);
});

/** The instructions without a comment above them. */
function unexplained(code) {
  const all = rows(code);
  return all
    .filter(({ text, note }, i) => note === null && text.trim() && (all[i - 1]?.note ?? null) === null)
    .map(({ text }) => text.trim());
}
for (const language of ['it', 'en'])
  test(`${language}: ogni programma è spiegato, nell’insieme e riga per riga`, () => {
    for (const file of FILES) {
      const chapter = manuscript(language, file);
      const benches = blocksOf(chapter, 'bench').map(({ name, text }) => [name, text]);
      const tasks = blocksOf(chapter, 'exercise')
        .filter(({ start }) => start)
        .flatMap(({ id, start, solution }) => [
          [id, start],
          [id, solution],
        ]);
      for (const [name, code] of [...benches, ...tasks]) {
        const where = `${file} ${name}`;
        const parts = explained(code);
        assert.ok(
          parts[0].notes.length && !parts[0].code.length,
          where + ': manca la spiegazione del programma',
        );
        for (const { notes } of parts) {
          const note = notes.join(' ');
          assert.ok(note.length <= 320 && /[.:]$/.test(note), `${where}: ${note}`);
        }
        // In the exercises two rows that show the same quantity share a comment.
        const left = unexplained(code).filter(line => !line.startsWith('show '));
        assert.deepEqual(left, [], where);
      }
    }
  });
