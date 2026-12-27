// How the six species look in relief: the shapes of their bodies, and what a colony of each is made of.
import { rgb } from '../relief/light.mjs';
import { ball, round, sharp, tube, turned } from '../relief/shapes.mjs';

export const COLORS = {
  viridia: rgb('#6cf5a6'),
  anhela: rgb('#ff8f7d'),
  fermenta: rgb('#f2b648'),
  messoria: rgb('#7db8ff'),
  textoria: rgb('#c7a6ff'),
  nubilia: rgb('#dff7f4'),
};
const VIRUS = rgb('#ff5a46');
const angles = many => Array.from({ length: many }, (_, k) => (k / many) * Math.PI * 2);
const line = (many, at) => Array.from({ length: many }, (_, i) => at(i / (many - 1)));

/** A worm: a tube that bends, and a crown of feathers. */
function plume() {
  const bend = y => [0.22 * Math.sin(y * 1.9), 0.12 * Math.sin(y * 2.6 + 1)];
  const body = [
    [0.2, 0],
    [0.17, 0.15],
    [0.15, 0.5],
    [0.16, 0.9],
    [0.2, 1.15],
    [0.24, 1.22],
    [0.18, 1.26],
    [0.02, 1.2],
  ];
  const [x, z] = bend(1.2);
  const feather = a =>
    line(9, t => {
      const far = 0.1 + 0.62 * Math.sin(t * 1.9);
      return [x + Math.cos(a) * far, 1.2 + 0.72 * Math.sin(t * 2.2), z + Math.sin(a) * far];
    });
  const thick = t => 0.045 * (1 - t) + 0.02 + 0.21 * Math.max(0, t - 0.85);
  return [...turned(body, 12, bend), ...angles(13).flatMap(a => tube(feather(a), thick, 5))];
}
/** A crystal with five arms. */
function star() {
  const half = Math.PI / 5;
  const at = (a, far, y) => [Math.cos(a) * far, y, Math.sin(a) * far];
  const down = ([x, , z]) => [x, -0.05, z];
  return sharp(
    angles(5).flatMap(a => {
      const [tip, ridge, top] = [at(a, 1, 0.1), at(a, 0.55, 0.3), [0, 0.42, 0]];
      const [left, right] = [at(a - half, 0.4, 0.06), at(a + half, 0.4, 0.06)];
      return [
        [top, ridge, left],
        [ridge, tip, left],
        [top, right, ridge],
        [ridge, right, tip],
        [left, tip, down(tip)],
        [left, down(tip), down(left)],
        [tip, right, down(right)],
        [tip, down(right), down(tip)],
      ];
    }),
  );
}
const STEM = [
  [0.13, 0],
  [0.09, 0.2],
  [0.08, 0.7],
  [0.1, 0.85],
];
const HAT = [
  [0.06, 0.72],
  [0.42, 0.74],
  [0.52, 0.8],
  [0.5, 0.9],
  [0.36, 1.06],
  [0.18, 1.15],
  [0, 1.18],
];
const cap = () => [...turned(STEM, 10, y => [0.06 * Math.sin(y * 3), 0]), ...turned(HAT, 18)];
const MOUND = [
  [0.5, 0],
  [0.52, 0.12],
  [0.44, 0.34],
  [0.26, 0.5],
  [0, 0.56],
];
const BELL = [
  [0, 0.05],
  [0.4, -0.02],
  [0.52, 0.02],
  [0.5, 0.18],
  [0.36, 0.36],
  [0.16, 0.45],
  [0, 0.47],
];
/** A jellyfish of the air, with its threads. */
function jelly() {
  const thread = (a, k) =>
    line(7, t => [
      Math.cos(a) * 0.3 + 0.05 * Math.sin(t * 8.4 + k),
      -t * 0.78,
      Math.sin(a) * 0.3 + 0.05 * Math.cos(t * 7.2 + k),
    ]);
  const threads = angles(7).flatMap((a, k) => tube(thread(a, k), t => 0.038 - 0.03 * t, 5));
  return [...turned(BELL, 20), ...threads];
}
/** A virus: twenty faces, and a spike on each corner. */
function capsid() {
  const corners = new Map(
    ball(0)
      .flat()
      .map(p => [p.map(v => v.toFixed(3)).join(), p]),
  );
  const spike = p => [
    ...tube([p.map(v => v * 0.7), p.map(v => v * 1.18)], () => 0.035, 5),
    ...round(ball(1)).map(([q, way]) => [q.map((v, i) => v * 0.09 + p[i] * 1.2), way]),
  ];
  const body = ball(0).map(face => face.map(p => p.map(v => v * 0.78)));
  return [...sharp(body), ...[...corners.values()].flatMap(spike)];
}
const REED = [
  [0.05, 0],
  [0.045, 0.5],
  [0.02, 0.95],
  [0, 1.1],
];
export const SHAPES = {
  bead: () => round(ball(2)),
  plume,
  star,
  cap,
  capsid,
  mound: () => turned(MOUND, 20),
  jelly,
  reed: () => turned(REED, 5, y => [0.18 * y * y, 0.05 * y]),
};

/** What a colony is made of, around its place. chance(k): numbers that are always the same for the same colony. */
const COLONIES = {
  viridia: chance => [
    { shape: 'bead', at: [0, 0.3, 0], size: 0.52 },
    ...Array.from({ length: 9 }, (_, k) => {
      const [turn, far] = [k * 2.4, 0.34 + 0.5 * chance(k)];
      const y = 0.26 + 0.75 * (0.85 - far) * chance(k + 20);
      const at = [Math.cos(turn) * far, y, Math.sin(turn) * far];
      return { shape: 'bead', at, size: 0.13 + 0.17 * chance(k + 40), own: k % 3 ? 0.05 : 0.2 };
    }),
  ],
  anhela: chance => [{ shape: 'plume', size: 1.1 + 0.3 * chance(1), tilt: 0.12 }],
  fermenta: () => [
    { shape: 'mound', size: 1.25 },
    ...[0, 1, 2, 3].map(k => {
      const at = [0.35 * Math.sin(k * 2.2), 0.85 + k * 0.42, 0.35 * Math.cos(k * 1.9)];
      return { shape: 'bead', at, size: 0.2 - k * 0.025, own: 0.22 };
    }),
  ],
  messoria: chance => [{ shape: 'star', size: 1 + 0.3 * chance(1), own: 0.1, tilt: 0.1 }],
  textoria: chance => [{ shape: 'cap', size: 1.15 + 0.5 * chance(1), tilt: 0.1 * (chance(2) - 0.5) }],
  nubilia: chance => [{ shape: 'jelly', at: [0, 2.1 + chance(1), 0], size: 1.05, own: 0.06 }],
};
const LARGE = 1.65; // colonies are larger than life, to be seen from the sky
/** The bodies of a colony that stands at a point of the island. grown: from 0, when it is born, to 1. */
export function colony(name, [x, y, z], share, chance) {
  const grown = share * LARGE;
  return COLONIES[name](chance).map(({ at = [0, 0, 0], size, own = 0.05, ...more }, k) => ({
    ...more,
    at: [x + at[0] * grown, y + at[1] * grown, z + at[2] * grown],
    size: size * grown,
    turn: chance(60) * 6.28,
    beat: 0.05 + 0.9 * chance(70 + k),
    color: COLORS[name],
    own,
  }));
}
/** The viruses around a sick population. */
export function swarm([x, y, z], turn) {
  return Array.from({ length: 9 }, (_, k) => {
    const [a, far] = [k * 2.4 + turn, 1.4 + k * 0.42];
    const at = [x + Math.cos(a) * far, y + 3.6 + 1.1 * Math.sin(k * 1.9 + turn), z + Math.sin(a) * far];
    return { shape: 'capsid', at, size: 0.62, turn: k + turn, tilt: k * 0.7, color: VIRUS, own: 0.16 };
  });
}
