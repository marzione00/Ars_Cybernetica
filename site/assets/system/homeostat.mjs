// The homeostat of Ashby (Design for a Brain, 1952): units that push one another in ways that nobody knows, and that
// change their own connections at random when they go beyond a limit.
//
// The deviation of each unit goes back to zero by itself in about an hour, and is pushed by the others as much as
// their own deviations, each through a connection of random strength and sign. Every unit has a selector with
// twenty-five positions, each of which holds a set of connections. At every stroke of the clock a unit beyond the
// limit goes on to its next position. Now and then the whole apparatus receives a blow.
import { Search } from './values.mjs';

const POSITIONS = 25;
const LIMIT = 1; // deviation beyond which a unit changes its connections
const END = 1.5; // the needle cannot go further than this
const STEP = 0.02; // hours
const KEPT = 25; // steps between two states that are kept: half an hour
const CLOCK = 50; // steps between two strokes: an hour
const BLOWS = 1200; // steps between two blows: a day
const FORCE = 0.6; // the greatest deviation given by a blow

/** The steps of a course, by which its cost is worked out. */
export const stepsIn = hours => Math.round(hours / STEP);

/** The twenty-five sets of connections of a unit, towards all the others. */
function selector(unit, { n, strength, joined }, random) {
  return Array.from({ length: POSITIONS }, () =>
    Array.from({ length: n }, (_, j) =>
      j !== unit && random.share() < joined ? strength * (2 * random.share() - 1) : 0,
    ),
  );
}
/**
 * The course of n units for so many hours. From the hour «turned» on, somebody has reversed the connections that leave
 * from the first unit. See Search in values.mjs for what it gives.
 */
export function homeostat({ n, strength, joined, turned = Infinity }, hours, random) {
  const units = Array.from({ length: n }, (_, i) => i);
  const selectors = units.map(i => selector(i, { n, strength, joined }, random));
  const places = units.map(() => 0);
  const blow = () => FORCE * (2 * random.share() - 1);
  let x = units.map(blow);
  const levels = [x];
  const jumps = [];
  for (let step = 1; step <= stepsIn(hours); step++) {
    const felt = step * STEP > turned ? [-x[0], ...x.slice(1)] : x; // what the others feel of each unit
    const pushed = units.map(i => selectors[i][places[i]].reduce((sum, a, j) => sum + a * felt[j], -x[i]));
    x = x.map((v, i) => Math.max(-END, Math.min(END, v + STEP * pushed[i])));
    if (step % CLOCK === 0)
      for (const i of units)
        if (Math.abs(x[i]) > LIMIT) {
          places[i] = (places[i] + 1) % POSITIONS;
          jumps.push({ t: step * STEP, unit: i });
        }
    if (step % BLOWS === 0) x = x.map(v => v + blow());
    if (step % KEPT === 0) levels.push(x);
  }
  return new Search({ levels, jumps, hours });
}
