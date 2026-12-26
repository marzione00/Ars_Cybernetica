// The functions of the language that describe networks of lamps which watch one another. The fields of each one are
// described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, whole } from './demands.mjs';
import { lamps } from './lamps.mjs';

const MOST = 400; // lamps
const MOST_WATCHED = 8;
const LONGEST = 1000; // strokes

export const ON_LAMPS = {
  lamps: {
    takes: 'nnnn',
    chance: true,
    example: 'lamps(100, 2, 0.5, 200)',
    does: it`il corso, per t rintocchi, di n lampade: ciascuna ne osserva K altre e si accende secondo una regola casuale, che risponde «accesa» con probabilità p`,
    work([n, K, lit, strokes], { line, random, spend, drawn, item }) {
      whole(n, 2, MOST, it`Il numero di lampade`, line);
      whole(K, 0, Math.min(MOST_WATCHED, n), it`Il numero di lampade osservate`, line);
      between(lit, 0, 1, it`La probabilità`, line);
      whole(strokes, 2, LONGEST, it`Il numero di rintocchi`, line);
      spend((n * (strokes * 2 * (K + 1) + 2 ** K) * COST.word) / 2, line);
      const value = lamps({ n, K, lit }, strokes, random);
      drawn.push({ value, item });
      return value;
    },
  },
  still: {
    takes: 'v',
    share: true,
    example: 'still(L)',
    does: it`quota delle lampade che nella seconda metà del tempo non cambiano mai stato`,
    work([{ rows, half }]) {
      const late = rows.slice(half);
      const same = late[0].filter((v, i) => late.every(row => row[i] === v));
      return same.length / late[0].length;
    },
  },
  cycle: {
    takes: 'v',
    example: 'cycle(L)',
    does: it`dopo quanti rintocchi la figura delle lampade si ripete; 0 se non si è ancora ripetuta`,
    work: ([{ cycle }]) => cycle ?? 0,
  },
  touched: {
    takes: 'v',
    share: true,
    example: 'touched(L)',
    does: it`quota delle lampade che alla fine sono in uno stato diverso se a metà del tempo se ne inverte una`,
    work: ([{ rows, twin }]) => {
      const [a, b] = [rows.at(-1), twin.at(-1)];
      return a.filter((v, i) => v !== b[i]).length / a.length;
    },
  },
};
