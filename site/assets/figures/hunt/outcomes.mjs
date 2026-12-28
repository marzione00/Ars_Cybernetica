// The four outcomes of competition: for each pair of weights, the lines along which each species does not change and the
// courses from two beginnings.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { solve } from '../engine/solve.mjs';
import { rivals } from './model.mjs';

const [WIDTH, HEIGHT, GAP] = [262, 168, 56];
const ROOM = 100;
const MOST = 170;
/** The weights of the second species on the first and of the first on the second, in each square. */
export const CASES = [
  [0.6, 1.5],
  [1.5, 0.6],
  [0.6, 0.6],
  [1.5, 1.5],
];
const STARTS = [
  [12, 60],
  [60, 12],
];
export const courseOf = (weights, start) =>
  solve(rivals({ growth: 1, rooms: [ROOM, ROOM], weights }), start, { time: 60, steps: 300 }).map(
    ({ x }) => x,
  );

export function figure() {
  const scene = new Sheet(
    it`Quattro quadri con le linee di due specie concorrenti: nel primo prevale la prima, nel secondo la seconda, nel terzo convivono, nel quarto prevale quella più numerosa all’inizio`,
  );
  const names = [it`prevale la prima`, it`prevale la seconda`, it`convivenza`, it`prevale la più numerosa`];
  const squares = CASES.map((weights, i) => {
    const [left, top] = [(i % 2) * (WIDTH + GAP), Math.floor(i / 2) * (HEIGHT + GAP)];
    const at = ([x, y]) => [left + (x / MOST) * WIDTH, top + HEIGHT - (y / MOST) * HEIGHT];
    scene.wire([at([0, MOST]), at([0, 0]), at([MOST, 0])], 'axis');
    scene.text([left + WIDTH, top + HEIGHT + 20], it`prima specie`, 'end quiet');
    scene.text([left + 6, top + 4], it`seconda specie`, 'start quiet');
    const [a, b] = weights;
    // Where the first does not change x + a y is the room, where the second does not change it is y + b x.
    const lines = [
      scene.wire([at([ROOM, 0]), at([0, ROOM / a])], 'curve teal'),
      scene.wire([at([0, ROOM]), at([ROOM / b, 0])], 'curve amber'),
    ];
    const courses = STARTS.map(start => scene.wire(courseOf(weights, start).map(at), 'curve blue'));
    const ends = STARTS.map(start => scene.ring(at(courseOf(weights, start).at(-1)), 6, 'blue lit'));
    const name = scene.text([left + WIDTH / 2, top + HEIGHT + 40], names[i], 'strong');
    return { lines, courses, ends, name };
  });
  scene.key(
    [0, 2 * (HEIGHT + GAP) + 6],
    [
      ['teal', it`la prima specie non varia`],
      ['amber', it`la seconda specie non varia`],
      ['blue', it`le traiettorie da due inizi`],
    ],
  );
  const steps = [
    it`Le due linee non si incrociano, e quella della prima specie è la più esterna. Dovunque si cominci la seconda scompare.`,
    it`Con le linee scambiate l’esito è l’opposto.`,
    it`Ciascuna specie danneggia sé stessa più di quanto danneggi l’altra. Le linee si incrociano, e l’incrocio richiama ogni traiettoria.`,
    it`Ciascuna danneggia l’altra più di sé stessa. L’incrocio respinge, e sopravvive la specie che all’inizio era più numerosa.`,
  ];
  const show = (k, t) =>
    squares.forEach(({ lines, courses, ends, name }, i) => {
      lines.forEach(line => line.fade(i <= k ? 1 : 0.25));
      courses.forEach(line => line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
      ends.forEach(ring => ring.fade(i < k || (i === k && t > 0.98) ? 1 : 0));
      name.fade(i <= k ? 1 : 0);
    });
  return { scene, steps, show };
}
