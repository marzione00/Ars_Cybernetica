// The figures of the museum: node tools/periods.mjs FILE... reads what tools/periods.c has printed, keeps the smallest
// figure of each period, follows it with the game of the site to be sure that the period is that, and writes
// site/assets/life/periods.mjs. What the museum already shows is kept, unless something smaller has been found.
import { readFileSync, writeFileSync } from 'node:fs';
import { PERIODS } from '../site/assets/life/periods.mjs';
import { centred, covered, read, written } from '../site/assets/system/forms.mjs';
import { Board } from '../site/assets/system/life.mjs';

const TARGET = new URL('../site/assets/life/periods.mjs', import.meta.url);
const SIDE = 90; // of the board on which a figure is followed

/** After how many generations a figure comes back; null if it does not within those given. */
function periodOf(code, patience) {
  const board = new Board('hexagon', SIDE);
  for (const place of covered(board, centred(read(code)), board.at(SIDE / 2, SIDE / 2 - 1)))
    board.set(place, true);
  const first = board.cells.slice();
  for (let t = 1; t <= patience; t++) {
    board.step();
    if (first.every((v, i) => v === board.cells[i])) return t;
  }
  return null;
}
const files = process.argv.slice(2);
if (!files.length) throw new Error('usage: node tools/periods.mjs FILE...');
const best = new Map(Object.entries(PERIODS).map(([period, code]) => [Number(period), code]));
for (const line of files.flatMap(file => readFileSync(file, 'utf8').split('\n')).filter(Boolean)) {
  const [period, , ...places] = line.trim().split(' ');
  const known = best.get(Number(period));
  if (known && read(known).length <= places.length) continue;
  const code = written(places.map(place => place.split(',').map(Number)));
  if (periodOf(code, Number(period)) !== Number(period))
    throw new Error(`not a figure of period ${period}: ${line}`);
  best.set(Number(period), code);
}
const list = [...best].sort(([a], [b]) => a - b);
const text = readFileSync(TARGET, 'utf8');
const start = text.indexOf('export const PERIODS');
writeFileSync(
  TARGET,
  `${text.slice(0, start)}export const PERIODS = {\n${list.map(([period, code]) => `  ${period}: '${code}',`).join('\n')}\n};\n`,
);
console.log(list.map(([period, code]) => `${period}: ${read(code).length} stones`).join(', '));
