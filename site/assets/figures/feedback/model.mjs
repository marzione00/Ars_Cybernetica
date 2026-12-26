// The engine of the Amphitrite: speed in knots, steam in hundredths of the ordinary, time in minutes.
import { solve } from '../engine/solve.mjs';

export const WANTED = 16;
const STEAM = 100;
const POWER = 0.16; // knots for each hundredth of steam
const [SHIP, VALVE] = [5, 2]; // how long the ship and the valve take to follow
export const WIND = 3; // knots taken away by the head wind of the first evening

/** The speed that is left without a wind, once the governor has done what it can. */
export const offset = (K, wind = WIND) => wind / (1 + POWER * K);
/** The greatest strength of the second wheel with which the ship finds its speed again. */
export const strongest = K => ((SHIP + VALVE) * (1 + POWER * K)) / (SHIP * VALVE * POWER);

/**
 * The course of the speed when the wind rises and falls. K is the strength of the first wheel, q that of the second;
 * «most» is as far as the valve opens, and «careful» stops the second wheel while the valve is at its end.
 */
export function voyage(
  { K = 0, q = 0, wind = WIND, from = 10, to = Infinity, most = 1000, careful = false },
  time,
) {
  const rate = ([v, s, w], t) => {
    const error = WANTED - v;
    const order = STEAM + K * error + w;
    const blows = t >= from && t < to ? wind : 0;
    const free = !careful || order < most || error < 0;
    return [
      (POWER * s - v - blows) / SHIP,
      (Math.max(0, Math.min(most, order)) - s) / VALVE,
      free ? q * error : 0,
    ];
  };
  return solve(rate, [WANTED, STEAM, 0], { time }).map(({ t, x: [v, s, w] }) => ({ t, v, s, w }));
}
/** The activity of a bacterium after the food has increased, and the chemical memory that brings it back. */
export const adapts = time =>
  solve(([m], t) => [0.4 * (1 - (m - (t >= 5 ? 0.8 : 0)))], [1], { time }).map(({ t, x: [m] }) => ({
    t,
    m,
    a: m - (t >= 5 ? 0.8 : 0),
  }));
