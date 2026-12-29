// Savanna and forest under the same rain: the trees that cover the ground when the rain increases slowly, and when it
// diminishes. Between the two leaps the past decides (after Staver, Archibald and Levin, 2011).
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { crossing } from './model.mjs';

const [DRY, WET] = [0.5, 3]; // metres of rain in a year
const UP = crossing(DRY, WET, 0.05, 125);
const DOWNWARD = crossing(WET, DRY, 0.95, 125);
/** The rain at which the trees make their leap, on a way. */
const leap = way => way.find(([, trees], i) => i && Math.abs(trees - way[i - 1][1]) > 0.2)[0];
export const LEAPS = { up: leap(UP), down: leap(DOWNWARD) };

export function figure() {
  const scene = new Sheet(
    it`La superficie coperta dagli alberi secondo la pioggia: quando la pioggia aumenta la savana resiste fino a ${number(LEAPS.up, 1)} m all’anno, quando diminuisce la foresta resiste fino a ${number(LEAPS.down, 1)} m`,
  );
  const at = plot(
    scene,
    { x: [DRY, WET, it`pioggia, in metri all’anno`], y: [0, 100, it`superficie coperta dagli alberi, %`] },
    {
      x: [0.5, 1, 1.5, 2, 2.5, 3].map(v => [v, number(v, 1)]),
      y: [0, 25, 50, 75, 100].map(v => [v, whole(v)]),
    },
  );
  const place = ([rain, trees]) => at([rain, 100 * trees]);
  const between = scene.tile(
    [at([LEAPS.down, 0]), at([LEAPS.up, 0]), at([LEAPS.up, 100]), at([LEAPS.down, 100])],
    'blue',
  );
  const [up, downward] = [
    scene.wire(UP.map(place), 'curve green'),
    scene.wire(DOWNWARD.map(place), 'curve teal'),
  ];
  const spot = scene.ring(place(UP[0]), 8, 'amber lit');
  scene.key(
    [0, 330],
    [
      ['green', it`mentre la pioggia aumenta`],
      ['teal', it`mentre la pioggia diminuisce`],
      ['blue', it`savana oppure foresta`],
    ],
  );
  const steps = [
    it`Dove gli alberi sono pochi l’erba è continua e brucia spesso, e il fuoco uccide quelli giovani. La pioggia aumenta, e la savana resiste fino a ${number(LEAPS.up, 1)} m all’anno.`,
    it`La foresta fa ombra all’erba e il fuoco non vi si propaga. La pioggia diminuisce, e la foresta resiste fino a ${number(LEAPS.down, 1)} m.`,
    it`Fra i due valori la stessa pioggia mantiene una savana o una foresta, secondo la vegetazione che ha trovato.`,
  ];
  const show = (k, t) => {
    const reached = way => way[Math.round(t * (way.length - 1))];
    const here = k === 1 ? reached(DOWNWARD) : k ? DOWNWARD.at(-1) : reached(UP);
    const [[x0, y0], [x, y]] = [place(UP[0]), place(here)];
    spot.shift([x - x0, y - y0]).fade(k === 2 ? 0 : 1);
    const drawn = (line, way, seen) => {
      const part = way.slice(0, Math.max(2, Math.round(seen * way.length)));
      line
        .draw(part.map(place))
        .reveal(1)
        .fade(seen ? 1 : 0);
    };
    drawn(up, UP, k ? 1 : t || 0.01);
    drawn(downward, DOWNWARD, k > 1 ? 1 : k ? t || 0.01 : 0);
    between.fade(k === 2 ? 0.3 * t : 0);
  };
  return { scene, steps, show };
}
