// The functions of the language that describe the game of life. The fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, whole } from './demands.mjs';
import { garden } from './life.mjs';

const MOST = 100; // rows
const LONGEST = 3000; // generations

/** The two boards differ in their name and in the words that describe them. */
const sown = (lattice, name, does) => ({
  takes: 'nnnn',
  chance: true,
  example: `${name}(40, 0.4, 300, 0)`,
  does,
  work([n, share, generations, struck], { line, random, spend, drawn, item }) {
    whole(n, 4, MOST, it`Il numero di righe`, line);
    if (lattice === 'hexagon') whole(n / 2, 2, MOST / 2, it`La metà del numero di righe`, line);
    between(share, 0, 1, it`La parte dei posti occupati`, line);
    whole(generations, 2, LONGEST, it`Il numero di generazioni`, line);
    between(struck, 0, 1, it`La parte dei posti invertiti`, line);
    spend(n * n * generations * COST.place, line);
    const value = garden({ lattice, n, sown: share, struck }, generations, random);
    drawn.push({ value, item });
    return value;
  },
});
export const ON_LIFE = {
  life: sown(
    'square',
    'life',
    it`il corso, per t generazioni, del gioco della vita su n righe di quadrati, occupati all’inizio con probabilità p; a metà del tempo una parte w dei posti viene invertita`,
  ),
  hexlife: sown(
    'hexagon',
    'hexlife',
    it`lo stesso su esagoni, con la regola di Bays: un posto nasce accanto a due occupati e resta accanto a tre o a cinque; le righe sono in numero pari`,
  ),
  alive: {
    takes: 'yn',
    share: true,
    example: 'alive(V, 150)',
    does: it`quota dei posti occupati alla generazione t`,
    work([{ frames, n }, t], { line }) {
      whole(t, 0, frames.length - 1, it`La generazione`, line);
      return frames[t].length / (n * n);
    },
  },
  quiet: {
    takes: 'y',
    example: 'quiet(V)',
    does: it`da quale generazione la figura comincia a ripetersi; 0 se non si è ancora ripetuta`,
    work: ([{ entered }]) => entered ?? 0,
  },
  same: {
    takes: 'y',
    share: true,
    example: 'same(V)',
    does: it`quota dei posti occupati prima che una parte venisse invertita, e occupati di nuovo alla fine`,
    work([{ frames, half }]) {
      if (half === null) return 1;
      // A figure that beats is looked at for twelve generations, before the blow and at the end.
      const during = to => new Set(frames.slice(Math.max(0, to - 11), to + 1).flatMap(one => [...one]));
      const [before, after] = [during(half - 1), during(frames.length - 1)];
      return before.size ? [...before].filter(place => after.has(place)).length / before.size : 1;
    },
  },
};
