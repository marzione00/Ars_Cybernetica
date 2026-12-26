// Planets with feedbacks taken at random, after Tyrrell (2020): how the temperature of each one is pushed depends only on
// the temperature itself, and accidents of random size strike it all the time. A planet whose temperature leaves the
// habitable range is lost, and does not return.
import { Worlds } from './values.mjs';

export const RANGE = [-10, 60]; // degrees between which a planet is habitable
export const SPAN = 30; // eras of a hundred million years: three thousand million in all
const NODES = 8; // temperatures, ten degrees apart, where the feedback of a planet is drawn
const STEP = 0.05; // eras
const KEPT = 5; // steps between two temperatures that are kept
const STEPS = Math.round(SPAN / STEP);
const [LOW, HIGH] = RANGE;
const CENTRE = (LOW + HIGH) / 2;

/** The steps of one planet, for the cost of a program: each one is followed twice. */
export const STEPS_EACH = 2 * STEPS;
/** A number from the normal law with mean zero and deviation one. */
const normal = random =>
  Math.sqrt(-2 * Math.log(1 - random.share())) * Math.cos(2 * Math.PI * random.share());
/** The feedbacks of a planet: degrees for each era, at every node. */
export const feedbacks = (strength, random) => Array.from({ length: NODES }, () => strength * normal(random));
/** The feedback at a temperature, on the line between the two nearest nodes. */
export function pushed(nodes, temperature) {
  const place = ((temperature - LOW) / (HIGH - LOW)) * (NODES - 1);
  const i = Math.min(NODES - 2, Math.floor(place));
  return nodes[i] + (place - i) * (nodes[i + 1] - nodes[i]);
}
/** The temperatures of a planet, a quarter of an era apart, as long as it is habitable. */
export function follow(nodes, { accidents, pull }, random) {
  let temperature = CENTRE - 15 + 30 * random.share();
  const course = [temperature];
  const blow = accidents * Math.sqrt(STEP);
  for (let step = 1; step <= STEPS; step++) {
    temperature +=
      STEP * (pushed(nodes, temperature) - pull * (temperature - CENTRE)) + blow * normal(random);
    if (temperature < LOW || temperature > HIGH) return course;
    if (step % KEPT === 0) course.push(temperature);
  }
  return course;
}
const END = STEPS / KEPT; // the last temperature of a planet that has lasted
const whole = course => course.length > END;

/**
 * So many planets, each followed twice with the same feedbacks and other accidents. «strength» is how strong the random
 * feedbacks are, «pull» a regulation that brings all of them back towards the middle. See Worlds in values.mjs for what
 * it gives.
 */
export function worlds({ n, strength, accidents, pull }, random) {
  const pairs = Array.from({ length: n }, () => {
    const nodes = feedbacks(strength, random);
    return [1, 2].map(() => follow(nodes, { accidents, pull }, random));
  });
  return new Worlds({
    courses: pairs.map(([first]) => first),
    lived: pairs.map(([first]) => whole(first)),
    again: pairs.map(([, second]) => whole(second)),
    end: END,
  });
}
