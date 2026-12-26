// A landscape of two traits, whose heights depend on what another species is. It is drawn as columns, and somebody who
// stands on it climbs by single steps, always towards the highest neighbour.
export const SIDE = 9;
/** The landscapes that follow one another while the other species changes; a hill is [column, row, height, width]. */
const HILLS = [
  [
    [2, 6, 0.42, 1.7],
    [6.5, 2, 0.3, 1.6],
  ],
  [
    [6, 6.5, 0.4, 1.6],
    [2, 1.5, 0.3, 1.7],
  ],
  [
    [6.5, 2.4, 0.42, 1.7],
    [1.5, 6.5, 0.26, 1.5],
  ],
];
/** The fitness in a place, between 0 and 1, about one half on average. */
export const height = ([column, row], landscape) =>
  0.4 +
  HILLS[landscape].reduce(
    (sum, [x, y, tall, wide]) =>
      sum + tall * Math.exp(-((column - x) ** 2 + (row - y) ** 2) / (2 * wide ** 2)),
    0,
  );
export const cells = Array.from({ length: SIDE * SIDE }, (_, i) => [i % SIDE, Math.floor(i / SIDE)]);

/** The way up from a place: every cell that is touched, to the top. */
export function climb(from, landscape) {
  const way = [from];
  for (;;) {
    const here = way.at(-1);
    const near = cells.filter(([x, y]) => Math.abs(x - here[0]) + Math.abs(y - here[1]) === 1);
    const best = near.reduce((a, b) => (height(b, landscape) > height(a, landscape) ? b : a));
    if (height(best, landscape) <= height(here, landscape)) return way;
    way.push(best);
  }
}
