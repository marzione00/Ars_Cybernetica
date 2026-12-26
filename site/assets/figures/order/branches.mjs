// How fast the liquid of a pan turns, against the heating: one state under the threshold, two beyond it.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { solve } from '../engine/solve.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** The speed of the liquid, for a heating r in units of the threshold and a slight asymmetry of the pan. */
export const rate =
  (r, slight = 0) =>
  ([x]) => [(r - 1) * x - x ** 3 + slight];
export const speed = r => Math.sqrt(Math.max(0, r - 1));
const HEATING = 1.6;
const course = first => solve(rate(HEATING), [first], { time: 14, steps: 90 }).map(({ x }) => x[0]);

export function figure() {
  const scene = new Sheet(
    it`La velocità del liquido in funzione del riscaldamento: nulla fino alla soglia, poi due rami simmetrici che si aprono verso l’alto e verso il basso, mentre lo stato di quiete rimane possibile e instabile`,
  );
  const at = plot(
    scene,
    { x: [0, 2, it`riscaldamento, in unità della soglia`], y: [-1.1, 1.1, it`velocità, con il verso`] },
    { x: [0, 0.5, 1, 1.5, 2].map(v => [v, number(v, 1)]), y: [-1, 0, 1].map(v => [v, number(v, 0)]) },
  );
  scene.wire([at([0, 0]), at([1, 0])], 'curve blue');
  const rest = scene.wire([at([1, 0]), at([2, 0])], 'curve red dashed');
  const branches = [1, -1].map(sign =>
    scene.wire(along(1, 2, r => sign * speed(r), 60).map(at), 'curve blue'),
  );
  const marks = [1, -1].map(() => scene.ring([0, 0], 8, 'amber lit'));
  const runs = [0.02, -0.02].map(course);
  const steps = [
    it`Sotto la soglia un solo stato è possibile. Qualunque movimento si estingue e il liquido ritorna fermo.`,
    it`Oltre la soglia la quiete è ancora uno stato possibile, ed è diventata instabile. Se ne aprono altri due, uguali e opposti.`,
    it`Due disturbi piccolissimi e di verso contrario conducono ai due stati opposti. Dopo la scelta ciascuno resiste ai disturbi ordinari.`,
  ];
  const show = (k, t) => {
    for (const branch of branches) branch.fade(k ? 1 : 0).reveal(k === 1 ? t : 1);
    rest.fade(k ? 1 : 0);
    marks.forEach((mark, i) => {
      const x = runs[i][Math.round(t * (runs[i].length - 1))];
      mark.fade(k === 2 ? 1 : 0).shift(at([HEATING, x]));
    });
  };
  return { scene, steps, show };
}
