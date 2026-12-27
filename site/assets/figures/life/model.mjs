// The calculations of chapter 4 that are not in the workshop: what would happen if every place chose its neighbours at
// random, and the results of many boards.
import { LATTICES } from '../../system/life.mjs';

/** In how many ways k places can be chosen out of n. */
const ways = (n, k) => Array.from({ length: k }, (_, i) => (n - i) / (i + 1)).reduce((a, b) => a * b, 1);
/** The share of living places in the next generation, when the living neighbours are as many as chance gives. */
export function mixed(lattice, share) {
  const { near, rule } = LATTICES[lattice];
  const n = near(0).length;
  const chance = k => ways(n, k) * share ** k * (1 - share) ** (n - k);
  const sum = list => list.reduce((all, k) => all + chance(k), 0);
  return share * sum(rule.stay) + (1 - share) * sum(rule.birth);
}
/** The share that remains the same from one generation to the next, by that reckoning. */
export function balanced(lattice) {
  let share = 0.5;
  for (let i = 0; i < 400; i++) share = mixed(lattice, share);
  return share;
}
/**
 * The share of living places when the board has begun to repeat, for each share at the beginning: means of twelve boards
 * of 128 rows on squares and of twenty boards of 100 rows on hexagons. tests/unit/chapter-04.test.mjs tries them again.
 */
export const SOWN = [0.02, 0.05, 0.08, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9];
export const LEFT = {
  square: [
    0.0003, 0.0085, 0.0228, 0.0258, 0.0284, 0.0294, 0.0293, 0.0288, 0.0312, 0.0281, 0.0282, 0.0138, 0.0037,
    0.0003, 0,
  ],
  hexagon: [
    0.0037, 0.014, 0.0197, 0.0211, 0.0196, 0.0177, 0.0178, 0.0174, 0.0178, 0.0179, 0.0177, 0.017, 0.0182,
    0.017, 0.0177,
  ],
};
