// The models and the measures of the chapter on predation and competition. On Dione, one of the Nereids, there is grass
// for as many goats as on Galatea, and two dogs arrived in the twelfth year.
import { ROOM } from '../crowd/model.mjs';
import { solve } from '../engine/solve.mjs';

const GROWTH = 0.4; // of the goats when they are few, a year
/** A dog never takes more than «most» goats a year, and half as many when the goats are «half». */
export const DOGS = { most: 8, half: 100, gain: 0.14, loss: 0.6 };
export const ARRIVAL = 12; // years after the first ten goats

/** What a dog takes in a year when there are so many goats. */
const taken = goats => (DOGS.most * goats) / (goats + DOGS.half);
/** The rates of goats and dogs, where there is grass for so many goats. */
export const dione =
  (room = ROOM) =>
  ([goats, dogs]) => [
    GROWTH * goats * (1 - goats / room) - dogs * taken(goats),
    dogs * (DOGS.gain * taken(goats) - DOGS.loss),
  ];
/** The goats that feed the dogs exactly, whatever the grass. */
export const NEEDED = (DOGS.loss * DOGS.half) / (DOGS.gain * DOGS.most - DOGS.loss);
/** The dogs that take exactly what so many goats gain. */
export const sustained = (goats, room = ROOM) =>
  (GROWTH * (1 - goats / room) * (goats + DOGS.half)) / DOGS.most;
/** The grass above which goats and dogs no longer come to rest: the top of the curve is at the goats that are needed. */
export const BORDER = 2 * NEEDED + DOGS.half;

const YEARS = 30;
/** The two registers, counted every four years: [year, goats, dogs]. */
export const alone = year => ROOM / (1 + (ROOM / 10 - 1) * Math.exp(-GROWTH * year));
export function together(years = YEARS) {
  const before = Array.from({ length: ARRIVAL * 4 }, (_, i) => [i / 4, alone(i / 4), 0]);
  const time = years - ARRIVAL;
  const after = solve(dione(), [alone(ARRIVAL), 2], { time, steps: 4 * time });
  return [...before, ...after.map(({ t, x }) => [ARRIVAL + t, ...x])];
}
/** The fewest and the most goats, and the fewest dogs, once the course is always the same. */
export function extremes(room) {
  const list = solve(dione(room), [NEEDED * 1.1, 4], { time: 400, steps: 4000 }).slice(2400);
  const of = k => list.map(({ x }) => x[k]);
  return { least: Math.min(...of(0)), most: Math.max(...of(0)), dogs: Math.min(...of(1)) };
}

/** The simplest equations (Lotka, 1925; Volterra, 1926), with the same goats and dogs. */
const PLAIN = { hunt: 0.05, gain: 0.1 };
export const plain = ([goats, dogs]) => [
  goats * (GROWTH - PLAIN.hunt * dogs),
  dogs * (PLAIN.gain * PLAIN.hunt * goats - DOGS.loss),
];
export const CENTRE = [DOGS.loss / (PLAIN.gain * PLAIN.hunt), GROWTH / PLAIN.hunt];

/** Sharks and rays out of a hundred fish sold at the market of Fiume (D’Ancona, 1926). */
export const FIUME = [11.9, 21.4, 22.1, 21.2, 36.4, 27.3, 16.0, 15.9, 14.8, 10.7].map((share, i) => [
  1914 + i,
  share,
]);
/** The means of prey and of predators in the Adriatic of the model, for a share of the fish taken each year. */
export const SEA = { growth: 1, loss: 0.5, hunt: 3.6 };
export const means = fishing => [SEA.loss + fishing, (SEA.growth - fishing) / SEA.hunt];
export const sharks = fishing => {
  const [prey, predators] = means(fishing);
  return predators / (prey + predators);
};

/** The hares of Kluane, against those of the land left as it was (Krebs and others, 1995). */
export const HARES = [1, 2, 3, 11];

/**
 * Two species of Paramecium, alone and together: individuals in half a cubic centimetre, day after day (Gause, 1934,
 * table 4 of the appendix, medium «one loop»). A day without a count is null.
 */
export const AURELIA = {
  alone: [2, 6, 24, 75, 182, 264, 318, 373, 396, 443, 454, 420, 438, 492, 468, 400, 472],
  mixed: [2, 10, 29, 68, 144, 164, 168, 248, 240, null, 281, null, 300, null, null, 360, 294],
};
export const CAUDATUM = {
  alone: [2, 6, 31, 46, 76, 115, 118, 140, 125, 137, 162, 124, 135, 133, 110, 113, 127],
  mixed: [2, 5, 15, 32, 52, 40, 32, 36, 40, 32, 20, 30, 12, 16, 20, 12, 9],
};
/** Their growth in a day, the room for each one, and how much one of a species counts for the other. */
export const TUBE = { growth: 1.2, rooms: [433, 129], weights: [2.2, 0.36] };
/** The rates of two competitors: weights says how much of the first one of the second takes away, and the opposite. */
export const rivals =
  ({ growth, rooms: [K, L], weights: [a, b] }) =>
  ([x, y]) => [growth * x * (1 - (x + a * y) / K), growth * y * (1 - (y + b * x) / L)];
export const tube = (start, time = 16) => solve(rivals(TUBE), start, { time, steps: 160 });
