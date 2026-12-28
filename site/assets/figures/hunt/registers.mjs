// The two registers of the Nereids: the same goats for twelve years, then with and without two dogs.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { ARRIVAL, alone, together } from './model.mjs';

const END = 72; // years
const LAST = 28; // the last count in the register
const COURSE = together(END);
export const COUNTS = Array.from({ length: LAST / 4 + 1 }, (_, i) => {
  const year = 4 * i;
  return [year, alone(year), COURSE.find(([when]) => Math.abs(when - year) < 1e-6)[1]];
});

export function figure() {
  const scene = new Sheet(
    it`Le capre di Galatea e di Dione, contate ogni quattro anni: uguali fino al dodicesimo anno, poi ${whole(COUNTS.at(-1)[1])} sulla prima e ${whole(COUNTS.at(-1)[2])} sulla seconda, dove sono arrivati due cani`,
  );
  const at = plot(
    scene,
    { x: [0, END, it`anni dopo le prime dieci capre`], y: [0, 400, it`capre`] },
    {
      x: [0, 12, 24, 36, 48, 60, 72].map(v => [v, whole(v)]),
      y: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
    },
  );
  const galatea = scene.wire(along(0, END, alone).map(at), 'curve teal');
  const course = scene.wire(
    COURSE.map(([year, goats]) => at([year, goats])),
    'curve amber',
  );
  const dogs = scene.wire(
    COURSE.map(([year, , pack]) => at([year, 10 * pack])),
    'curve red',
  );
  const rings = COUNTS.map(([year, one, two]) => [
    scene.ring(at([year, one]), 8, 'teal'), // wider, to be seen around the other when they coincide
    scene.ring(at([year, two]), 4.5, 'amber'),
  ]);
  const arrival = scene.wire([at([ARRIVAL, 0]), at([ARRIVAL, 400])], 'curve red dashed');
  scene.key(
    [0, 330],
    [
      ['teal', it`capre di Galatea`],
      ['amber', it`capre di Dione`],
      ['red', it`cani di Dione, moltiplicati per dieci`],
    ],
  );
  const steps = [
    it`Nei primi dodici anni i due registri riportano gli stessi numeri, 10, 45, 154 e 303. L’erba e le capre erano uguali.`,
    it`Nel dodicesimo anno arrivano due cani. Su Galatea le capre si fermano a quattrocento, su Dione se ne contano ${COUNTS.slice(
      4,
    )
      .map(([, , two]) => whole(two))
      .join(', ')}.`,
    it`Le equazioni del capitolo proseguono il registro. Le capre diminuiscono, i cani restano senza cibo, le capre ritornano, e il ciclo si ripete ogni ventisette anni.`,
  ];
  const show = (k, t) => {
    const year = [ARRIVAL * t, ARRIVAL + (LAST - ARRIVAL) * t, LAST + (END - LAST) * t][k];
    course
      .draw(COURSE.filter(([when]) => when <= year + 1e-6).map(([when, goats]) => at([when, goats])))
      .reveal(1);
    galatea.draw(along(0, Math.max(0.1, year), alone).map(at)).reveal(1);
    const pack = COURSE.filter(([when]) => when >= ARRIVAL && when <= year + 1e-6);
    dogs.fade(pack.length > 1 ? 1 : 0);
    if (pack.length > 1) dogs.draw(pack.map(([when, , count]) => at([when, 10 * count]))).reveal(1);
    arrival.fade(k ? 1 : 0);
    rings.forEach((pair, i) => pair.forEach(ring => ring.fade(COUNTS[i][0] <= year + 1e-6 ? 1 : 0)));
  };
  return { scene, steps, show };
}
