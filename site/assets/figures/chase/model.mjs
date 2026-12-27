// The models of chapter 9 that can be worked out without a simulation: the height at which two species keep each other,
// the chase between offices and cards, the versions of a card.
import { mostVersions } from '../../system/versions.mjs';

// ---- The mean fitness of species that run
const normal = x => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
/** The probability that a normal variable is greater than x, by Simpson’s rule. */
function beyond(x) {
  const [parts, end] = [400, 8];
  const h = (end - x) / parts;
  let sum = normal(x) + normal(end);
  for (let i = 1; i < parts; i++) sum += normal(x + i * h) * (i % 2 ? 4 : 2);
  return (sum * h) / 3;
}
/**
 * What a species gains with a change that it keeps, in units of one contribution, when it stands at a height x above
 * one half: the change draws again n = K + 1 contributions, and is kept when the sum grows.
 */
function gain(K, x) {
  const n = K + 1;
  const spread = Math.sqrt(n / 6);
  const a = (n * x) / spread;
  return spread * (normal(a) / beyond(a) - a);
}
/** The height above one half at which the gain equals what the changes of the others take away: C for each of them. */
export function height(K, C, species = 2) {
  let [low, high] = [0, 0.5];
  for (let i = 0; i < 60; i++) {
    const x = (low + high) / 2;
    if (C * (species - 1) * x > gain(K, x)) high = x;
    else low = x;
  }
  return low;
}

// ---- The chase between two kinds of offices and two kinds of cards
const CHASE = { a: 0.1, b: 0.1, h: 0.8, p: 0.5 };
/** The share of offices of the first kind, h, and that of the cards written against them, p, day by day. */
export function chase({ a, b, h, p } = CHASE, days = 400, step = 0.05) {
  const rate = ([h0, p0]) => [-a * h0 * (1 - h0) * (2 * p0 - 1), b * p0 * (1 - p0) * (2 * h0 - 1)];
  const list = [{ t: 0, h, p }];
  let state = [h, p];
  for (let i = 1; i <= Math.round(days / step); i++) {
    const k1 = rate(state);
    const k2 = rate(state.map((v, j) => v + (step / 2) * k1[j]));
    state = state.map((v, j) => v + step * k2[j]);
    list.push({ t: i * step, h: state[0], p: state[1] });
  }
  return list;
}
/** The share of cards that pass, with so many offices and cards of the first kind. */
export const passing = (h, p) => h * p + (1 - h) * (1 - p);
/** The days after which the chase returns where it began. */
export function turn(list) {
  const start = list[0].p;
  let above = false;
  for (const { t, p } of list) {
    if (p < start - 1e-6) above = true;
    else if (above && p >= start) return t;
  }
  return Infinity;
}

// ---- The versions of a card
/** The part of the card of the third greenhouse that makes it harmful: six positions in a row. */
export const HARMFUL = '1111000000111111';
export const freeIn = (marks, start, r = 8) =>
  [...marks.slice(start, start + r)].filter(mark => mark === '1').length;
export const versionsOf = (marks, r = 8) => mostVersions(parseInt(marks, 2), marks.length, r);
