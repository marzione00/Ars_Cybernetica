// Asks challenges.c for the best answers to the challenges of Ludus Vitae: node tools/challenges.mjs [names]. It writes the
// measures that the page compares with those of the reader, and the answers with which the tests check them. It needs a C
// compiler. Without names all the challenges are looked at again, which takes some ten minutes.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { MEASURES, figure, runsOf } from '../site/assets/life/trail/referee.mjs';
import { TASKS } from '../site/assets/life/trail/regions.mjs';
import { FORMS, shape } from '../site/assets/system/forms.mjs';

const ANSWERS = new URL('../tests/unit/answers.json', import.meta.url);
const RECORDS = new URL('../site/assets/life/trail/records.mjs', import.meta.url);
/** An answer so rare that chance alone would take too long to meet it. */
const SEEDS = { vessel: '1,-1 2,-1 3,-1 0,0 3,0 3,1 3,2 1,3' };
/** The answers from which the search goes on: that one, and those of the times before, so that nothing gets worse. */
const seedsOf = id =>
  [SEEDS[id], ...Object.values(answers[id] ?? {}).map(({ stones }) => stones)].filter(Boolean);
const LARGEST = 60; // places of a form that is recognised: see census.mjs
const lattices = ['square', 'hexagon'];
const answers = existsSync(ANSWERS) ? JSON.parse(readFileSync(ANSWERS, 'utf8')) : {};

const written = points => points.map(point => point.join(',')).join(' ');
const forms = lattices.flatMap((lattice, i) =>
  Object.entries(FORMS[lattice])
    .filter(([name, { period }]) => period && name !== 'gun' && shape(lattice, name).length <= LARGEST)
    .map(([name, { late = 0, period }]) =>
      ['form', i, name, late, period, written(shape(lattice, name))].join(' '),
    ),
);
/** A goal as the program reads it: its name, a number, a form. */
const goalLine = ([name, wanted]) =>
  Array.isArray(wanted)
    ? `goal ${name} ${wanted[1]} ${wanted[0]}`
    : `goal ${name} ${wanted === true ? 0 : wanted}`;
function linesOf(task) {
  const { id, lattice, room, stones, hand = [], zone, apart } = task;
  const run = ({ given = [], self, lit = [], gate = [], goal }) => [
    'run',
    ...given.map(one => 'given ' + written(figure(lattice, one))),
    ...(self ? ['self ' + written(figure(lattice, given[0]))] : []),
    ...lit.map(group => 'lit ' + written(group)),
    ...(gate.length ? ['gate ' + written(gate)] : []),
    ...Object.entries(goal).map(goalLine),
  ];
  return [
    `task ${id} ${lattices.indexOf(lattice)} ${room}`,
    ...(stones ? [`stones ${stones}`] : []),
    ...seedsOf(id).map(stones => 'seed ' + stones),
    ...hand.flatMap(([name, many]) => Array(many).fill(`hand ${name}`)),
    ...(zone ? ['zone ' + zone.join(' ')] : []),
    ...(apart ? ['apart ' + apart.join(' ')] : []),
    ...runsOf(task).flatMap(run),
    'solve',
  ];
}

const program = join(mkdtempSync(join(tmpdir(), 'challenges-')), 'challenges');
execFileSync('cc', [
  '-O3',
  '-march=native',
  '-o',
  program,
  new URL('challenges.c', import.meta.url).pathname,
]);
const names = process.argv.slice(2);
const chosen = TASKS.filter(({ id }) => !names.length || names.includes(id));
const solver = spawn(program, { stdio: ['pipe', 'pipe', 'inherit'] });
solver.stdin.end([...forms, ...chosen.flatMap(linesOf)].join('\n') + '\n');
for await (const line of createInterface({ input: solver.stdout })) {
  const { id, tried, won, ...best } = JSON.parse(line);
  if (!won) throw new Error(`${id}: nessuna soluzione su ${tried}`);
  answers[id] = best;
  const told = Object.entries(best).map(([name, { marks }]) => `${name} ${marks.join('/')}`);
  console.log(`${id}: ${won} su ${tried}.`, told.join(', '));
}
const known = TASKS.filter(({ id }) => answers[id]);
const records = known.map(({ id }) => {
  const marks = MEASURES.map((name, i) => answers[id][name].marks[i]);
  return `'${id}': [${marks.join(', ')}],`;
});
/** Writes a file in the form that prettier would give it. */
async function write(url, text) {
  const path = fileURLToPath(url);
  writeFileSync(path, await format(text, { ...(await resolveConfig(path)), filepath: path }));
}
await write(ANSWERS, JSON.stringify(Object.fromEntries(known.map(({ id }) => [id, answers[id]]))));
await write(
  RECORDS,
  `// The best marks that the search has found for each challenge: stones, time and space, each of them perhaps with an answer
// of its own. Written by tools/challenges.mjs.
export const RECORDS = {
${records.join('\n')}
};
`,
);
