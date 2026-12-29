// The shapes of what lives on the island: a tree, a bush, a fern, a tuft of grass, a goat, a dog, a gull, a starfish.
import { ball, round, sharp, tube, turned } from '../relief/shapes.mjs';

const angles = many => Array.from({ length: many }, (_, k) => (k / many) * Math.PI * 2);
const line = (many, at) => Array.from({ length: many }, (_, i) => at(i / (many - 1)));
/** A ball drawn out in three directions, and put somewhere. */
const lump = ([x, y, z], [a, b, c], times = 1) =>
  round(ball(times)).map(([p, way]) => [
    [x + p[0] * a, y + p[1] * b, z + p[2] * c],
    [way[0] / a, way[1] / b, way[2] / c].map(v => v / Math.hypot(way[0] / a, way[1] / b, way[2] / c)),
  ]);
/** The same with faces, and uneven: the crown of a tree has no polish. */
const rugged = ([x, y, z], [a, b, c], times = 1) =>
  sharp(
    ball(times).map(face =>
      face.map(([u, v, w]) => {
        const by = 1 + 0.2 * Math.sin(u * 7.3 + v * 3.1 + x * 9) * Math.cos(w * 6.1 - v * 4.7 + z * 7);
        return [x + u * a * by, y + v * b * by, z + w * c * by];
      }),
    ),
  );
const limb = (from, to, thick, sides = 4) => tube([from, to], t => thick * (1 - 0.3 * t), sides);
/** A leaf as a strip of triangles along a line, seen from both sides. */
function leaf(points, half) {
  const faces = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const [w, v] = [half(i / (points.length - 1)), half((i + 1) / (points.length - 1))];
    const side = [b[2] - a[2], 0, a[0] - b[0]];
    const by = Math.hypot(...side) || 1;
    const at = ([x, y, z], far) => [x + (side[0] / by) * far, y, z + (side[2] / by) * far];
    const [p, q, r, s] = [at(a, -w), at(a, w), at(b, v), at(b, -v)];
    faces.push([p, q, r], [p, r, s]);
  }
  return sharp(faces).map(([p, way]) => [p, way[1] < 0 ? way.map(v => -v) : way]);
}
const crown = () => [
  ...rugged([0, 1.22, 0], [0.56, 0.46, 0.56]),
  ...rugged([0.36, 0.98, 0.14], [0.36, 0.3, 0.36], 0),
  ...rugged([-0.3, 1.0, -0.26], [0.38, 0.32, 0.38], 0),
  ...rugged([-0.1, 0.94, 0.36], [0.34, 0.28, 0.34], 0),
];
const TRUNK = [
  [0.13, 0],
  [0.09, 0.3],
  [0.07, 0.95],
];
const bush = () => [
  ...rugged([0, 0.28, 0], [0.42, 0.34, 0.42], 0),
  ...rugged([0.26, 0.2, 0.14], [0.28, 0.24, 0.28], 0),
  ...rugged([-0.2, 0.2, -0.22], [0.3, 0.26, 0.3], 0),
];
const fern = () =>
  angles(7).flatMap(a => {
    const way = [Math.cos(a), Math.sin(a)];
    const arch = line(4, t => [way[0] * 0.62 * t, 0.12 + 0.62 * Math.sin(t * 2.3), way[1] * 0.62 * t]);
    return leaf(arch, t => 0.1 * Math.sin(0.5 + 2.6 * t));
  });
const tuft = () =>
  angles(6).flatMap((a, k) => {
    const [x, z, high] = [Math.cos(a), Math.sin(a), 0.62 + 0.24 * (k % 3)];
    const blade = line(3, t => [x * (0.1 + 0.3 * t * t), high * t, z * (0.1 + 0.3 * t * t)]);
    return leaf(blade, t => 0.055 * (1 - t) + 0.006);
  });
const legs = (long, wide, high, thick) =>
  [
    [long, wide],
    [long, -wide],
    [-long, wide],
    [-long, -wide],
  ].flatMap(([x, z]) => limb([x, high, z], [x, 0, z], thick));
const goat = () => [
  ...lump([0, 0.5, 0], [0.44, 0.2, 0.19]),
  ...limb([0.32, 0.56, 0], [0.55, 0.86, 0], 0.11, 6),
  ...lump([0.63, 0.88, 0], [0.16, 0.09, 0.08], 0),
  ...legs(0.28, 0.1, 0.44, 0.05),
];
const horns = () =>
  [0.05, -0.05].flatMap(z =>
    tube(
      line(5, t => [0.56 - 0.3 * t * t, 0.95 + 0.24 * Math.sin(t * 2.4), z * (1 + 2.4 * t)]),
      t => 0.032 * (1 - 0.8 * t),
      5,
    ),
  );
const dog = () => [
  ...lump([0, 0.42, 0], [0.4, 0.13, 0.12]),
  ...limb([0.32, 0.46, 0], [0.5, 0.66, 0], 0.07, 5),
  ...lump([0.62, 0.66, 0], [0.18, 0.06, 0.06], 0),
  ...limb([-0.36, 0.46, 0], [-0.66, 0.62, 0], 0.03),
  ...legs(0.28, 0.07, 0.38, 0.036),
];
const gull = () => [
  ...lump([0, 0.16, 0], [0.24, 0.12, 0.12], 0),
  ...lump([0.2, 0.28, 0], [0.09, 0.08, 0.07], 0),
  ...limb([0.26, 0.28, 0], [0.38, 0.26, 0], 0.025),
];
/** A gull in the air, with its wings open. */
function flying() {
  const wing = side =>
    leaf(
      line(4, t => [0.02 - 0.12 * t * t, 0.16 * Math.sin(t * 2.6), side * (0.06 + 0.66 * t)]),
      t => 0.13 * (1 - 0.85 * t),
    );
  return [...lump([0, 0, 0], [0.26, 0.08, 0.09], 0), ...wing(1), ...wing(-1)];
}
function star() {
  const at = (a, far, y) => [Math.cos(a) * far, y, Math.sin(a) * far];
  const half = Math.PI / 5;
  return sharp(
    angles(5).flatMap(a => {
      const [tip, ridge, top] = [at(a, 1, 0.06), at(a, 0.5, 0.26), [0, 0.34, 0]];
      const [left, right] = [at(a - half, 0.36, 0.05), at(a + half, 0.36, 0.05)];
      return [
        [top, ridge, left],
        [ridge, tip, left],
        [top, right, ridge],
        [ridge, right, tip],
      ];
    }),
  );
}
const FLAME = [
  [0.16, 0],
  [0.24, 0.16],
  [0.17, 0.42],
  [0.06, 0.74],
  [0, 0.96],
];
/** The shapes of what does not move, and of what does. */
export const ROOTED = { crown, trunk: () => turned(TRUNK, 6), bush, fern, tuft, bead: () => round(ball(0)) };
export const MOVING = {
  ...{ goat, horns, dog, gull, flying, star },
  ...{ flame: () => turned(FLAME, 6, y => [0.12 * y * y, 0]), bead: () => round(ball(1)) },
};
