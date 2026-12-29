// The three ways in which who comes first can act on who comes after (Connell and Slatyer, 1977): it helps it, it is
// indifferent to it, it holds it back. The curves are those of a tree that arrives where a shrub already is, or is not.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { solve } from '../engine/solve.mjs';

const END = 160; // years
const PACE = 0.09; // of the tree in good conditions
const POOR = 0.028; // of the tree on bare rock
const shrub = year => 0.9 / (1 + Math.exp((year - 80) / 7)); // the shrubs grow old together
/** The growth of the tree in each of the three cases, without the shrub and with it. */
const RATES = [
  [() => POOR, year => (year < 10 ? POOR : PACE)],
  [() => PACE, () => PACE],
  [() => PACE, year => PACE * (1 - shrub(year) / 0.92)],
];
const course = pace =>
  solve(([a], year) => [pace(year) * a * (1 - a)], [0.01], { time: END, steps: END }).map(({ t, x }) => [
    t,
    100 * x[0],
  ]);
const COURSES = RATES.map(pair => pair.map(course));

export function figure() {
  const scene = new Sheet(
    it`La crescita degli alberi dove li ha preceduti un arbusto e dove non li ha preceduti nessuno: nel primo caso l’arbusto l’accelera, nel secondo non la modifica, nel terzo la impedisce finché vive`,
  );
  const at = plot(
    scene,
    { x: [0, END, it`anni`], y: [0, 100, it`superficie coperta, %`] },
    {
      x: [0, 40, 80, 120, 160].map(v => [v, whole(v)]),
      y: [0, 25, 50, 75, 100].map(v => [v, whole(v)]),
    },
  );
  const before = scene.wire(
    Array.from({ length: END + 1 }, (_, year) => at([year, 100 * shrub(year)])),
    'curve amber',
  );
  // The dashed line is above the other, and is seen on it when they coincide.
  const together = scene.wire(COURSES[0][1].map(at), 'curve green');
  const without = scene.wire(COURSES[0][0].map(at), 'curve teal dashed');
  scene.key(
    [0, 330],
    [
      ['amber', it`arbusti già presenti`],
      ['green', it`alberi, con gli arbusti`],
      ['teal', it`alberi, senza arbusti`],
    ],
  );
  const steps = [
    it`Facilitazione. Gli arbusti arricchiscono il terreno, e gli alberi crescono prima di quanto farebbero sulla roccia nuda.`,
    it`Tolleranza. Gli alberi crescono allo stesso modo con gli arbusti e senza. Arrivano per ultimi perché sono lenti.`,
    it`Inibizione. Gli arbusti occupano il posto e fanno ombra. Gli alberi aspettano che muoiano, e sarebbero giunti prima se non li avesse preceduti nessuno.`,
  ];
  const show = (k, t) => {
    const end = Math.max(2, Math.round(END * t));
    const part = list => list.slice(0, end + 1).map(at);
    before.draw(part(Array.from({ length: END + 1 }, (_, year) => [year, 100 * shrub(year)]))).reveal(1);
    without.draw(part(COURSES[k][0]));
    together.draw(part(COURSES[k][1])).reveal(1);
  };
  return { scene, steps, show };
}
