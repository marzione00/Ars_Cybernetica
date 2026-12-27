// The shapes of the bodies that stand on the ground: lists of points with their directions, three for each triangle.
import { cross, minus, unit } from './space.mjs';

const GOLDEN = (1 + Math.sqrt(5)) / 2;
const TIPS = [
  [-1, GOLDEN, 0],
  [1, GOLDEN, 0],
  [-1, -GOLDEN, 0],
  [1, -GOLDEN, 0],
].flatMap(([x, y, z]) => [
  [x, y, z],
  [z, x, y],
  [y, z, x],
]);
/** The twenty triangles between the tips that are nearest to one another, all turned outwards. */
const FACES = TIPS.flatMap((a, i) =>
  TIPS.slice(i + 1).flatMap((b, j) => TIPS.slice(i + j + 2).map(c => [a, b, c])),
)
  .filter(face => face.every((p, i) => Math.hypot(...minus(p, face[(i + 1) % 3])) < 2.1))
  .map(([a, b, c]) => {
    const out = cross(minus(b, a), minus(c, a)).reduce((sum, v, i) => sum + v * a[i], 0) > 0;
    return (out ? [a, b, c] : [a, c, b]).map(unit);
  });
/** A ball of triangles: twenty of them, or four times as many for each time that they are halved. */
export function ball(times) {
  const half = (a, b) => unit(a.map((v, i) => v + b[i]));
  let faces = FACES;
  for (let i = 0; i < times; i++)
    faces = faces.flatMap(([a, b, c]) => {
      const [d, e, f] = [half(a, b), half(b, c), half(c, a)];
      return [
        [a, d, f],
        [d, b, e],
        [f, e, c],
        [d, e, f],
      ];
    });
  return faces;
}
/** The triangles of a ball around the origin, as a round body. */
export const round = faces => faces.flat().map(p => [p, p]);
/** The same triangles as faces of a crystal. */
export const sharp = faces =>
  faces.flatMap(face => {
    const way = unit(cross(minus(face[1], face[0]), minus(face[2], face[0])));
    return face.map(p => [p, way]);
  });
/** A wall between rings of points; each ring is a list of [point, direction]. */
function wall(rings) {
  const list = [];
  for (let i = 0; i < rings.length - 1; i++)
    rings[i].forEach((a, k) => {
      const next = (k + 1) % rings[i].length;
      const [b, c, d] = [rings[i][next], rings[i + 1][next], rings[i + 1][k]];
      list.push(a, c, b, a, d, c);
    });
  return list;
}
const around = sides => Array.from({ length: sides }, (_, k) => (k / sides) * Math.PI * 2);
/** A profile, [radius, height] from the foot, turned around the vertical; bend(height): how far it is moved aside. */
export function turned(profile, sides, bend = () => [0, 0]) {
  return wall(
    profile.map(([radius, height], i) => {
      const [before, after] = [profile[Math.max(i - 1, 0)], profile[Math.min(i + 1, profile.length - 1)]];
      const [out, up] = [after[0] - before[0], after[1] - before[1]];
      const [x, z] = bend(height);
      return around(sides).map(a => [
        [x + Math.cos(a) * radius, height, z + Math.sin(a) * radius],
        unit([Math.cos(a) * up, -out, Math.sin(a) * up]),
      ]);
    }),
  );
}
/** A tube along a line of points; radius(share of the way). */
export function tube(line, radius, sides) {
  return wall(
    line.map((point, i) => {
      const [before, after] = [line[Math.max(i - 1, 0)], line[Math.min(i + 1, line.length - 1)]];
      const along = unit(minus(after, before));
      const one = unit(cross(along, Math.abs(along[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]));
      const other = cross(along, one);
      return around(sides).map(a => {
        const way = one.map((v, k) => v * Math.cos(a) + other[k] * Math.sin(a));
        return [point.map((v, k) => v + way[k] * radius(i / (line.length - 1))), way];
      });
    }),
  );
}
