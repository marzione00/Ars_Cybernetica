// Smooth chance, the same for the same seed: the shape of coasts, hills and clouds.

/** at(i, j): a number from 0 to 1 for a point of a grid; smooth(x, y): the same with details of every size. */
export function smoothChance(seed, details = 4) {
  const at = (i, j) => {
    let v = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 1442695041);
    v = Math.imul(v ^ (v >>> 13), 1274126177);
    return ((v ^ (v >>> 16)) >>> 0) / 2 ** 32;
  };
  const between = (x, y) => {
    const [i, j] = [Math.floor(x), Math.floor(y)];
    const [u, v] = [ease(x - i), ease(y - j)];
    const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const smooth = (x, y) => {
    let [sum, all] = [0, 0];
    for (let i = 0, by = 1, part = 0.5; i < details; i++, by *= 2.03, part /= 2) {
      sum += between(x * by + i * 11.7, y * by + i * 5.3) * part;
      all += part;
    }
    return sum / all;
  };
  return { at, smooth };
}
const ease = t => t * t * (3 - 2 * t);
/** From 0 to 1 while x goes from a to b, or down if b comes before a. */
export const slope = (a, b, x) => ease(Math.min(1, Math.max(0, (x - a) / (b - a))));
/** Between two colours, or two lists of numbers. */
export const blend = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
