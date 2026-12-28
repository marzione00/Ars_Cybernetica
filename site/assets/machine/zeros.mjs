// The line along which a function of two values is zero: the plane is divided into small squares, and where the sign
// changes between two corners the line passes between them.
import { mix } from '../figures/engine/space.mjs';

const [ACROSS, UP] = [72, 48];
const EDGE = 1e-3; // the border is left out: a species that is absent stays absent, and its rate is zero there

const between = ([p, a], [q, b]) => [mix(p[0], q[0], a / (a - b)), mix(p[1], q[1], a / (a - b))];
/** Pieces that have an end in common become one line, so that its dashes are regular. */
function joined(pieces, sizes) {
  const key = point => point.map((v, k) => Math.round((1e6 * v) / sizes[k])).join();
  const ends = new Map();
  for (const piece of pieces)
    for (const point of piece) ends.set(key(point), [...(ends.get(key(point)) ?? []), piece]);
  const left = new Set(pieces);
  /** Adds to a line all that follows its last point. */
  const follow = line => {
    for (;;) {
      const last = key(line.at(-1));
      const next = ends.get(last).find(piece => left.has(piece));
      if (!next) return line;
      left.delete(next);
      line.push(key(next[0]) === last ? next[1] : next[0]);
    }
  };
  const lines = [];
  for (const piece of pieces) if (left.delete(piece)) lines.push(follow(follow([...piece]).reverse()));
  return lines;
}
/** The lines where work(x, y) is zero, each one as a list of points; wide holds the ranges of x and of y. */
export function zeros(work, [[x0, x1], [y0, y1]]) {
  const corners = Array.from({ length: UP + 1 }, (_, j) =>
    Array.from({ length: ACROSS + 1 }, (_, i) => {
      const x = mix(x0, x1, mix(EDGE, 1 - EDGE, i / ACROSS));
      const y = mix(y0, y1, mix(EDGE, 1 - EDGE, j / UP));
      return [[x, y], work(x, y)];
    }),
  );
  const pieces = [];
  for (let j = 0; j < UP; j++)
    for (let i = 0; i < ACROSS; i++) {
      const [a, b, c, d] = [corners[j][i], corners[j][i + 1], corners[j + 1][i + 1], corners[j + 1][i]];
      if (![a, b, c, d].every(([, value]) => Number.isFinite(value))) continue;
      const crossed = [
        [a, b],
        [b, c],
        [c, d],
        [d, a],
      ].filter(([p, q]) => p[1] > 0 !== q[1] > 0);
      const points = crossed.map(([p, q]) => between(p, q));
      for (let k = 0; k + 1 < points.length; k += 2) pieces.push([points[k], points[k + 1]]);
    }
  return joined(pieces, [x1 - x0, y1 - y0]);
}
