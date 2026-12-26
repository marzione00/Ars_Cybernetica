// The space of the figures: x goes down to the right, y down to the left, z up. Nothing here touches the page.
export const COS = Math.sqrt(3) / 2;
export const round = value => Math.round(value * 10) / 10;

/** The projection on the drawing: the origin of the space falls on [ox, oy], one unit measures k. */
export const plane =
  ([ox, oy], k = 1) =>
  ([x, y, z = 0]) => [ox + (x - y) * COS * k, oy + ((x + y) / 2 - z) * k];

/** The line of a path through some points of the drawing. */
export const line = points => points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join('');

/** The points of a circle, or of an arc between two shares of a turn, in one of the three planes. */
export const circle = ([x, y, z], r, { across = 'xy', from = 0, to = 1, parts = 48 } = {}) =>
  Array.from({ length: parts + 1 }, (_, i) => {
    const angle = 2 * Math.PI * (from + ((to - from) * i) / parts);
    const [u, v] = [r * Math.cos(angle), r * Math.sin(angle)];
    return { xy: [x + u, y + v, z], xz: [x + u, y, z + v], yz: [x, y + u, z + v] }[across];
  });

/** A movement that starts and stops gently. */
export const smooth = t => t * t * (3 - 2 * t);
/** The part of a movement between two shares of its time: 0 before the first, 1 after the second. */
export const during = (t, from, to) => Math.max(0, Math.min(1, (t - from) / (to - from)));
export const mix = (a, b, t) => a + (b - a) * t;
export const mixPoint = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
