// The models of the figures and of the benches on the communities that take shape: the wood on the lava, the trees that
// replace one another, the savanna and the forest.
import { solve } from '../engine/solve.mjs';

/** Lichens, ferns and trees on a lava flow, as shares of its surface, and the soil, in centimetres: [years, L, F, A, S]. */
export function lava(end) {
  const rate = ([l, f, a, s]) => [
    0.3 * l * (1 - l - f - a) - 0.3 * l * f,
    0.4 * f * (s / (s + 2)) * (1 - f - a) - 0.02 * f - 0.1 * f * a,
    0.2 * a * (s / (s + 5)) * (1 - a) - 0.01 * a,
    0.05 * l + 0.1 * f + 0.15 * a - 0.005 * s,
  ];
  return solve(rate, [0.001, 0.001, 0.001, 0], { time: end, steps: end }).map(({ t, x }) => [t, ...x]);
}

/**
 * Under each tree of the wood of Princeton, how many of a hundred young trees belong to each species (Horn, 1975). The
 * order is: bigtooth aspen, gray birch, sassafras, black gum, sweet gum, white oak, red oak, hickory, tulip tree, red
 * maple, beech.
 */
const HORN = [
  [3, 5, 9, 6, 6, 0, 2, 4, 2, 60, 3],
  [0, 0, 47, 12, 8, 2, 8, 0, 3, 17, 3],
  [3, 1, 10, 3, 6, 3, 10, 12, 0, 37, 15],
  [1, 1, 3, 20, 9, 1, 7, 6, 10, 25, 17],
  [0, 0, 16, 0, 31, 0, 7, 7, 5, 27, 7],
  [0, 0, 6, 7, 4, 10, 7, 3, 14, 32, 17],
  [0, 0, 2, 11, 7, 8, 8, 8, 8, 33, 17],
  [0, 0, 1, 3, 1, 3, 13, 4, 9, 49, 17],
  [0, 0, 2, 4, 4, 0, 11, 7, 9, 29, 34],
  [0, 0, 13, 10, 9, 2, 8, 19, 3, 13, 23],
  [0, 0, 0, 2, 1, 1, 1, 1, 8, 6, 80],
];
export const [BIRCH, MAPLE, BEECH] = [1, 9, 10];
const sum = list => list.reduce((total, value) => total + value, 0);
/** The wood after some generations of trees, when at the beginning they are all of one species: a share for each species. */
export function generations(first, count) {
  const woods = [HORN.map((_, i) => (i === first ? 1 : 0))];
  for (let g = 0; g < count; g++)
    woods.push(HORN.map((_, j) => sum(woods.at(-1).map((share, i) => (share * HORN[i][j]) / sum(HORN[i])))));
  return woods;
}
/** How much of a wood should be changed to have another one. */
export const distance = (one, other) => sum(one.map((share, i) => Math.abs(share - other[i]))) / 2;

/** The share of the ground that is covered by trees, year by year, where so many metres of rain fall (bench «incendi»). */
const trees = rain => a => {
  const grass = (1 - a) ** 6;
  return 0.1 * a * (1 - 0.4 / rain - a) + 0.005 - (0.1 * a * grass) / (grass + 0.6 ** 6);
};
/** Where the trees stop, from some beginning. */
export function settled(rain, first) {
  const rate = trees(rain);
  let a = first;
  for (let year = 0; year < 4000; year++) a += rate(a);
  return a;
}
/** The same land while the rain changes slowly between two values: [rain, trees]. */
export function crossing(from, to, first, parts = 100) {
  let a = first;
  return Array.from({ length: parts + 1 }, (_, i) => {
    const rain = from + ((to - from) * i) / parts;
    a = settled(rain, a);
    return [rain, a];
  });
}

/** How many species live on an area, when ten times as much holds twice as many. */
const SLOPE = Math.log10(2);
export const speciesOn = area => 10 * area ** SLOPE;
