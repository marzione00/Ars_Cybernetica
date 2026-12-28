// Seaweed and urchins: the meadow that remains against the number of grazers, on the way up and on the way down
// (the grazing model of May, 1977).
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const FULL = 10; // the seaweed that the bottom can bear
/** What the seaweed gains in a unit of time, with a certain number of urchins. */
export const gain = (weed, urchins) => weed * (1 - weed / FULL) - (urchins * weed ** 2) / (1 + weed ** 2);
/** The amounts at which the seaweed stops changing, from the least to the greatest. */
export function rests(urchins) {
  const found = [];
  const STEP = 0.002;
  for (let weed = STEP; weed <= FULL; weed += STEP)
    if (gain(weed, urchins) * gain(weed + STEP, urchins) <= 0) found.push(weed + STEP / 2);
  return found;
}
const branch = (from, to, side) =>
  along(from, to, urchins => urchins, 120).map(([urchins]) => [urchins, rests(urchins).at(side)]);
/** The meadow while the urchins increase, and while they decrease. */
export const UP = branch(1, 3, -1);
export const DOWN = branch(3, 1, 0);
const jump = course => course.find(([, weed], i) => i && Math.abs(weed - course[i - 1][1]) > 2)[0];
/** The numbers of urchins at which the bottom changes state. */
export const FOLDS = { lost: jump(UP), regained: jump(DOWN) };

export function figure() {
  const scene = new Sheet(
    it`Le alghe di un fondale secondo il numero dei ricci: aumentando i ricci il prato resiste fino a ${number(FOLDS.lost, 1)} e poi scompare, diminuendoli ritorna soltanto sotto ${number(FOLDS.regained, 1)}`,
  );
  const at = plot(
    scene,
    { x: [1, 3, it`ricci, in unità del modello`], y: [0, 10, it`alghe, in unità del modello`] },
    {
      x: [1, 1.5, 2, 2.5, 3].map(v => [v, number(v, 1)]),
      y: [0, 2, 4, 6, 8, 10].map(v => [v, whole(v)]),
    },
  );
  const up = scene.wire(UP.map(at), 'curve red');
  const down = scene.wire(DOWN.map(at), 'curve green');
  scene.key(
    [0, 330],
    [
      ['red', it`i ricci aumentano`],
      ['green', it`i ricci diminuiscono`],
    ],
  );
  const steps = [
    it`I ricci aumentano, e il prato si dirada poco alla volta. A ${number(FOLDS.lost, 1)} il pascolo supera la crescita a ogni altezza, e in breve restano le rocce.`,
    it`Togliendo i ricci in soprannumero non accade nulla. Quelli rimasti bastano a mangiare ogni germoglio, e il prato ritorna soltanto quando sono scesi a ${number(FOLDS.regained, 1)}.`,
  ];
  const show = (k, t) => {
    up.reveal(k ? 1 : t).fade(k ? 0.5 : 1);
    down.fade(k ? 1 : 0).reveal(k ? t : 0);
  };
  return { scene, steps, show };
}
