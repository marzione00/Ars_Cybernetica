// The simplest equations of prey and predator in the plane of the two numbers: every beginning has a closed curve of
// its own, and all of the curves have the same centre.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { solve } from '../engine/solve.mjs';
import { CENTRE, plain } from './model.mjs';

export const STARTS = [
  [303, 2],
  [220, 5],
  [150, 7],
];
const COURSES = STARTS.map(start => solve(plain, start, { time: 20, steps: 400 }).map(({ x }) => x));
/** After how many steps a course comes back to where it began. */
const turn = course => {
  const size = ([x, y]) => Math.hypot((x - course[0][0]) / CENTRE[0], (y - course[0][1]) / CENTRE[1]);
  const away = course.findIndex(point => size(point) > 0.3);
  let best = away;
  for (let i = away; i < course.length; i++) if (size(course[i]) < size(course[best])) best = i;
  return best;
};
export const TURNS = COURSES.map(turn);

export function figure() {
  const scene = new Sheet(
    it`Capre e cani secondo le equazioni di Lotka e Volterra: tre curve chiuse, una dentro l’altra, intorno al punto di ${whole(CENTRE[0])} capre e ${whole(CENTRE[1])} cani`,
  );
  const at = plot(
    scene,
    { x: [0, 400, it`capre`], y: [0, 35, it`cani`], height: 280 },
    {
      x: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
      y: [0, 5, 10, 15, 20, 25, 30, 35].map(v => [v, whole(v)]),
    },
  );
  const lines = COURSES.map((course, i) =>
    scene.wire(course.slice(0, TURNS[i] + 1).map(at), `curve ${i ? 'teal' : 'amber'}`),
  );
  const centre = scene.ring(at(CENTRE), 7, 'red lit');
  const spot = scene.ring(at(STARTS[0]), 8, 'blue lit');
  scene.key(
    [0, 352],
    [
      ['amber', it`dal registro di Dione, 303 capre e 2 cani`],
      ['teal', it`da altri due inizi`],
      ['red', it`la media di ogni ciclo`],
    ],
  );
  const steps = [
    it`Con molte capre i cani aumentano. Quando i cani sono molti le capre diminuiscono, poi diminuiscono i cani, e il punto ritorna dove era partito.`,
    it`Ogni inizio descrive una curva propria. Un inverno che uccide metà delle capre sposta il punto su un’altra curva, e nulla lo riporta sulla prima.`,
    it`Le tre curve sono molto diverse e hanno la stessa media, ${whole(CENTRE[0])} capre e ${whole(CENTRE[1])} cani. La media non dipende dall’inizio.`,
  ];
  const show = (k, t) => {
    lines.forEach((line, i) => line.fade(i ? (k ? 1 : 0) : 1).reveal(i ? (k === 1 ? t : 1) : k ? 1 : t));
    centre.fade(k === 2 ? 1 : 0);
    spot.fade(k ? 0 : 1);
    const [x, y] = at(COURSES[0][Math.round(t * TURNS[0])]);
    const [x0, y0] = at(STARTS[0]);
    spot.shift([x - x0, y - y0]);
  };
  return { scene, steps, show };
}
