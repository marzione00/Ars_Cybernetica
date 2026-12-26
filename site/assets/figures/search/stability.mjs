// How often some units connected at random are stable: each one goes back to rest by itself, and is pushed by the
// others through connections drawn between −strength and strength, as in the homeostat of the workshop.
import { generator } from '../../system/random.mjs';

const times = (a, b) => a.map(row => b[0].map((_, j) => row.reduce((sum, v, k) => sum + v * b[k][j], 0)));
/** Whether every deviation dies away: the matrix of a short time is squared until it vanishes or explodes. */
export function stable(matrix) {
  let after = matrix.map((row, i) => row.map((v, j) => (i === j ? 1 : 0) + 0.005 * v));
  for (let k = 0; k < 20; k++) {
    after = times(after, after);
    const most = Math.max(...after.flat().map(Math.abs));
    if (most > 1e9) return false;
    if (most < 1e-6) return true;
  }
  return false;
}
/** The share of stable apparatuses among so many, drawn with a seed. */
export function chance({ n, strength = 2, joined = 1, samples, seed = 1 }) {
  const random = generator(seed);
  let count = 0;
  for (let s = 0; s < samples; s++) {
    const matrix = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => {
        if (i === j) return -1;
        return random.share() < joined ? strength * (2 * random.share() - 1) : 0;
      }),
    );
    if (stable(matrix)) count++;
  }
  return count / samples;
}
/** The mean number of attempts before the first success, and before the last of several that go on together. */
export const attempts = p => 1 / p;
export function together(p, groups) {
  let sum = 0;
  for (let k = 0, left = 1; left > 1e-9 && k < 1e6; k++) {
    left = 1 - (1 - (1 - p) ** k) ** groups;
    sum += left;
  }
  return sum;
}
