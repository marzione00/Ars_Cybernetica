// The functions of the language that describe apparatuses which look for their own stability by trial. The fields of each
// one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, whole } from './demands.mjs';
import { homeostat, stepsIn } from './homeostat.mjs';

const MOST = 12; // units
const STRONGEST = 5;
const LONGEST = 5000; // hours

export const ON_SEARCHES = {
  homeostat: {
    takes: 'nnnn',
    chance: true,
    example: 'homeostat(4, 2, 1, 200)',
    does: it`il corso, per h ore, di un omeostato con n unità, dove ciascuna risente di una quota g delle altre con una forza casuale fino a c, e cambia a caso i propri collegamenti quando supera il limite`,
    work([n, strength, joined, hours], { line, random, spend, drawn, item }) {
      whole(n, 1, MOST, it`Il numero di unità`, line);
      between(strength, 0, STRONGEST, it`La forza dei collegamenti`, line);
      between(joined, 0, 1, it`La quota di collegamenti`, line);
      whole(hours, 2, LONGEST, it`Il numero di ore`, line);
      spend(stepsIn(hours) * n ** 2 * COST.word, line);
      const value = homeostat({ n, strength, joined }, hours, random);
      drawn.push({ value, item });
      return value;
    },
  },
  jumps: {
    takes: 'h',
    example: 'jumps(H)',
    does: it`quante volte un’unità dell’omeostato ha cambiato i propri collegamenti`,
    work: ([search]) => search.jumps.length,
  },
  calm: {
    takes: 'h',
    share: true,
    example: 'calm(H)',
    does: it`1 se nell’ultimo terzo del tempo nessuna unità ha cambiato i propri collegamenti, 0 altrimenti`,
    work: ([{ jumps, hours }]) => (jumps.some(({ t }) => t > (2 * hours) / 3) ? 0 : 1),
  },
};
