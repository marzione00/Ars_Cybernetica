// The two models of the chapter on the harm done by a defence, in the units of the island: machines and days.
//
//   cards that spread    x' = GROWTH x (1 − x / ALL) − p x / (HALF + x)
//   alarms that spread   y' = s + CHECKS y² / (PAIR² + y²) − y / T
//
// The first is equation 6.5 of Nicolis and Prigogine: the mechanic's crew cleans p machines a day at the most, and half
// as many when HALF of them carry the card. In the second a machine that has been stopped makes others look suspect.
export const ALL = 400;
const [GROWTH, HALF] = [0.25, 40];
const [CHECKS, PAIR] = [60, 20];

export const spread = x => GROWTH * x * (1 - x / ALL);
export const cleaned = (x, p) => (p * x) / (HALF + x);
/** The numbers of struck machines, other than zero, at which the two rates are equal: none, or the lower and the upper. */
export function levels(p) {
  const share = HALF / ALL;
  const inside = (1 - share) ** 2 - 4 * share * (p / (GROWTH * HALF) - 1);
  if (inside < 0) return [];
  return [-1, 1].map(sign => (HALF * (1 - share + sign * Math.sqrt(inside))) / (2 * share));
}
/** The crew that is enough to keep the card out, and the one that is needed to drive it away. */
export const PREVENT = GROWTH * HALF;
export const CURE = (PREVENT * (1 + HALF / ALL) ** 2) / ((4 * HALF) / ALL);
/** A landscape whose slope is the rate with its sign changed: the state goes down along it. */
export const height = (x, p) =>
  -GROWTH * (x ** 2 / 2 - x ** 3 / (3 * ALL)) + p * (x - HALF * Math.log(1 + x / HALF));

export const alarms = y => (CHECKS * y ** 2) / (PAIR ** 2 + y ** 2);
/** The machines stopped at which the alarms keep themselves going, when a check takes T days: the threshold and the level. */
export function kindled(T) {
  const gain = (CHECKS * T) / PAIR;
  if (gain < 2) return [];
  return [-1, 1].map(sign => (PAIR * (gain + sign * Math.sqrt(gain ** 2 - 4))) / 2);
}
/** Above this number of days for a check the alarms can keep themselves going. */
export const SLOWEST = (2 * PAIR) / CHECKS;

const STEP = 0.01; // days
/**
 * The stopped machines, day by day: { t, y }. first: how many at the beginning; push(t): machines stopped in a day for
 * other reasons; brake: how much a rule that follows the number of stopped machines, with a delay, holds the alarms back.
 */
export function stops({ first = 0, push = () => 0, brake = 0, delay = 5, T = 1, days = 40 } = {}) {
  let [y, z] = [first, 0];
  const list = [{ t: 0, y }];
  for (let i = 1; i <= days / STEP; i++) {
    const rate = push((i - 1) * STEP) + alarms(y) - y / T - brake * y * z;
    z += ((y - z) / delay) * STEP;
    y = Math.max(0, y + rate * STEP);
    if (!(i % 20)) list.push({ t: i * STEP, y });
  }
  return list;
}
/** For how many days so many machines a day must be stopped for the alarms to go on by themselves afterwards. */
export function longest(push) {
  let [short, long] = [0, 40];
  const kindles = days =>
    stops({ push: t => (t < days ? push : 0), days: days + 20 }).at(-1).y > kindled(1)[0];
  if (!kindles(long)) return Infinity;
  for (let i = 0; i < 12; i++) {
    const middle = (short + long) / 2;
    if (kindles(middle)) long = middle;
    else short = middle;
  }
  return long;
}

/** The losses of an update given to the machines over W days, in machines: by its defect, and by the waiting. */
const update = { machines: 400, defect: 0.02, found: 0.25, struck: 0.0004 };
export const byDefect = (W, { machines, defect, found } = update) =>
  machines * defect * Math.min(1, found / W);
export const byWaiting = (W, { machines, struck } = update) => (machines * struck * W) / 2;
export const BEST = Math.sqrt((2 * update.defect * update.found) / update.struck);
