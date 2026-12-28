// Animals with one generation a year: the numbers between which they go on moving, against how fast they multiply
// (May, 1974).
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { visited } from './model.mjs';

const [FIRST, LAST, COLUMNS] = [1.6, 3.2, 200];
/** Where one number becomes two, two become four, and where their count has no end. */
export const FORKS = [2, 2.526, 2.692];
const rateOf = i => FIRST + ((LAST - FIRST) * i) / COLUMNS;

export function figure() {
  const scene = new Sheet(
    it`I valori fra i quali si muove una popolazione con una generazione all’anno: uno solo se si moltiplica lentamente, poi due, quattro, e infine una moltitudine senza ordine`,
  );
  const at = plot(
    scene,
    { x: [FIRST, LAST, it`ritmo della crescita, in un anno`], y: [0, 3, it`animali, in rapporto al posto`] },
    {
      x: [1.6, 2, 2.4, 2.8, 3.2].map(v => [v, number(v, 1)]),
      y: [0, 1, 2, 3].map(v => [v, number(v, 0)]),
    },
  );
  const marks = FORKS.slice(0, 3).map(rate => scene.wire([at([rate, 0]), at([rate, 3])], 'etch'));
  const columns = Array.from({ length: COLUMNS + 1 }, (_, i) =>
    visited(rateOf(i), 40).map(x => [rateOf(i), x]),
  );
  const dots = scene.dots(columns.flat().map(at), 'teal');
  const upTo = rate =>
    columns.filter((_, i) => rateOf(i) <= rate).reduce((sum, column) => sum + column.length, 0);
  const steps = [
    it`Fino a un ritmo di 2 la popolazione si ferma, e ogni colonna del disegno contiene un punto solo.`,
    it`Oltre 2 un anno di abbondanza è seguito da uno di scarsità. I valori diventano due, poi quattro, poi otto.`,
    it`Sopra ${number(FORKS[2], 2)} non si ripetono più. La regola è la stessa e non contiene nulla di casuale, e il numero dell’anno seguente non si può più prevedere a lungo.`,
  ];
  const ENDS = [FIRST, FORKS[0], FORKS[2], LAST];
  const show = (k, t) => {
    dots.first(upTo(ENDS[k] + (ENDS[k + 1] - ENDS[k]) * t));
    marks.forEach((mark, i) => mark.fade(i < [1, 2, 3][k] ? 1 : 0));
  };
  return { scene, steps, show };
}
