// Who weighs on whom: the traits of two species, the links inside each one and those between the two.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [STEP, LOW] = [88, 210];
/** For each trait of the first species, the other traits of its own and the trait of the other that weigh on it. */
const INSIDE = [
  [1, 4],
  [0, 2],
  [3, 5],
  [1, 2],
  [3, 5],
  [0, 4],
];
const OUTSIDE = [2, 0, 4, 2, 5, 1];
const [WATCHED, CHANGED] = [3, 2];
export const TOUCHED = OUTSIDE.map((from, i) => i).filter(i => OUTSIDE[i] === CHANGED);

export function figure() {
  const scene = new Sheet(
    it`Due file di sei caratteri, una per specie: il contributo di ciascun carattere della prima dipende da due altri della stessa fila e da uno della seconda`,
  );
  const above = i => [i * STEP, 0];
  const below = i => [i * STEP, LOW];
  const bow = (a, b) => {
    const [x0, x1] = [a * STEP, b * STEP];
    return Array.from({ length: 21 }, (_, k) => {
      const share = k / 20;
      return [x0 + (x1 - x0) * share, -20 - 4 * share * (1 - share) * (18 + 13 * Math.abs(a - b))];
    });
  };
  const inner = INSIDE.map((list, i) => list.map(j => scene.wire(bow(j, i), 'curve blue')));
  const outer = OUTSIDE.map((j, i) =>
    scene.wire(
      [
        [below(j)[0], LOW - 20],
        [above(i)[0], 20],
      ],
      'curve amber',
    ),
  );
  const first = OUTSIDE.map((_, i) => scene.ring(above(i), 17, 'blue'));
  const second = OUTSIDE.map((_, i) => scene.ring(below(i), 17, 'amber'));
  OUTSIDE.forEach((_, i) => {
    scene.text([above(i)[0], 5], String(i + 1));
    scene.text([below(i)[0], LOW + 5], String(i + 1));
  });
  scene.text([-34, 5], it`scheda`, 'end quiet');
  scene.text([-34, LOW + 5], it`ufficio`, 'end quiet');
  scene.room([0, -110], [0, LOW + 30]);
  const steps = [
    it`La prima specie è la scheda, la seconda l’ufficio che la esamina. Ciascuna ha sei caratteri, che possono assumere due valori.`,
    it`Il contributo del carattere ${WATCHED + 1} all’adattamento della scheda dipende anche da altri due caratteri della scheda stessa. Si dice che K è uguale a 2.`,
    it`Dipende inoltre da un carattere dell’ufficio, e C è uguale a 1. Ognuna delle sedici combinazioni dei quattro valori dà un contributo diverso, scelto a caso una volta per tutte.`,
    it`Lo stesso vale per gli altri caratteri. Quando la scheda cambia un proprio carattere, cambiano il suo contributo e quelli di chi ne dipende, in media K più uno.`,
    it`Quando l’ufficio cambia il proprio carattere ${CHANGED + 1}, i contributi dei caratteri ${TOUCHED.map(i => i + 1).join(it` e `)} della scheda vengono estratti di nuovo, senza che la scheda abbia fatto nulla.`,
  ];
  const show = (k, t) => {
    const seen = i => (i === WATCHED ? 1 : 0);
    inner.forEach((list, i) =>
      list.forEach(wire => wire.fade([0, seen(i) * t, seen(i), Math.max(seen(i), t * 0.8), 0.15][k])),
    );
    outer.forEach((wire, i) =>
      wire.fade([0, 0, seen(i) * t, Math.max(seen(i), t * 0.8), TOUCHED.includes(i) ? 1 : 0.15][k]),
    );
    first.forEach((ring, i) =>
      ring.colour(k > 0 && (k < 4 ? i === WATCHED : TOUCHED.includes(i)) ? 'blue lit' : 'blue'),
    );
    second.forEach((ring, i) => ring.colour(k === 4 && i === CHANGED ? 'amber lit' : 'amber'));
  };
  return { scene, steps, show };
}
