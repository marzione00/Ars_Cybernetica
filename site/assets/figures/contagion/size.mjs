// How many machines an epidemic strikes in all, against the number of machines that each one strikes: the equation of
// Kermack and McKendrick, and the outbreaks that have really taken hold in random networks of four hundred machines.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { web } from '../../system/network.mjs';
import { outbreak } from '../../system/outbreak.mjs';
import { generator } from '../../system/random.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { along, plot } from '../engine/plot.mjs';

const [MACHINES, LINKS, FIND, RUNS] = [400, 4, 0.25, 40];
const TRIED = [1.4, 1.7, 2, 2.4, 2.8, 3.2];

/** The share z that solves z = 1 − exp(−R z): zero up to R = 1. */
export function finalSize(ratio) {
  if (ratio <= 1) return 0;
  let z = 1;
  for (let i = 0; i < 400; i++) z = 1 - Math.exp(-ratio * z);
  return z;
}
/** The rate of a link that gives a ratio, when a copy passes along it with probability b / (b + d). */
const rateFor = ratio => (FIND * ratio) / (LINKS - ratio);
/** The mean size of the outbreaks that strike more than a tenth of the machines. */
export function observed(ratio, runs = RUNS) {
  const random = generator(5);
  const sizes = Array.from({ length: runs }, () => {
    const course = outbreak(web(MACHINES, LINKS, random), 1, { spread: rateFor(ratio), find: FIND }, random);
    return course.amount / MACHINES;
  }).filter(share => share > 0.1);
  return sizes.reduce((sum, share) => sum + share, 0) / sizes.length;
}
export function figure() {
  const scene = new Sheet(
    it`La quota di macchine colpite in tutto, nulla fino a R uguale a uno e poi rapidamente crescente; le simulazioni cadono vicino alla curva`,
  );
  const at = plot(
    scene,
    { x: [0, 4, it`macchine colpite da ciascuna, R`], y: [0, 1, it`quota colpita alla fine`] },
    { x: [0, 1, 2, 3, 4].map(v => [v, number(v)]), y: [0, 0.5, 1].map(v => [v, percent(v, 0)]) },
  );
  scene.wire([at([1, 0]), at([1, 1])], 'track dashed');
  scene.text(at([1.06, 0.93]), it`soglia`, 'start quiet');
  scene.wire([at([0, 0]), ...along(1, 4, finalSize).map(at)], 'curve red');
  for (const ratio of TRIED) scene.ring(at([ratio, observed(ratio)]), 6, 'amber');
  scene.key(
    [0, 330],
    [
      ['red', it`equazione di Kermack e McKendrick`],
      ['amber', it`media delle simulazioni in cui il contagio ha attecchito`],
    ],
  );
  return { scene };
}
