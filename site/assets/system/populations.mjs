// Animals that are few enough for chance to count. Flocks that live apart, each followed one year after another, and an
// archipelago whose islets are peopled and emptied (Levins, 1969).
import { Flocks, Archipelago } from './values.mjs';

export const CENTURY = 100; // years for which the flocks are followed
const AGES = 200; // years for which an archipelago is followed
const SEASONS = 4; // steps in a year of the archipelago
const SETTLED = 50; // the last years, over which the inhabited share is averaged
const COUNTED = 30; // births below which the animals are counted one at a time
const CROWD = 1e6; // animals in a flock, at most

const normal = random =>
  Math.sqrt(-2 * Math.log(1 - random.share())) * Math.cos(2 * Math.PI * random.share());
/** A whole number with a certain mean, by the law of Poisson: the mean is large enough to be close to normal, or small. */
function births(mean, random) {
  if (mean > COUNTED) return Math.max(0, Math.round(mean + Math.sqrt(mean) * normal(random)));
  const least = Math.exp(-mean);
  let [count, product] = [0, random.share()];
  while (product > least) {
    count++;
    product *= random.share();
  }
  return count;
}
/** The animals of a flock, year after year: at the end of the list it is gone, or a century has passed. */
function flock({ first, growth, room, accidents }, random) {
  const course = [first];
  let animals = first;
  while (animals && course.length <= CENTURY) {
    const luck = accidents ? accidents * normal(random) : 0;
    const mean = Math.min(CROWD, animals * Math.exp(growth * (1 - animals / room) + luck));
    animals = births(mean, random);
    course.push(animals);
  }
  return course;
}
export const flocks = ({ n, ...rules }, random) =>
  new Flocks({ courses: Array.from({ length: n }, () => flock(rules, random)), room: rules.room });

/** The steps of an archipelago, for the cost of a program. */
export const STEPS = AGES * SEASONS;
/**
 * So many islets, of which a share is lost to the animals. An empty one is reached from all the inhabited ones, at the
 * rate «reach» if all of them were; an inhabited one is emptied at the rate «empties». Half of them begin inhabited.
 */
export function archipelago({ n, reach, empties, lost }, random) {
  const barren = Array.from({ length: n }, (_, i) => i < Math.round(lost * n));
  // The islets that are lost are scattered among the others.
  for (let i = n - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [barren[i], barren[j]] = [barren[j], barren[i]];
  }
  let lit = barren.map(dead => !dead && random.share() < 0.5);
  const years = [lit];
  for (let step = 1; step <= STEPS; step++) {
    const share = lit.filter(Boolean).length / n;
    const [arrives, leaves] = [reach * share, empties].map(rate => 1 - Math.exp(-rate / SEASONS));
    lit = lit.map((here, i) => !barren[i] && (here ? random.share() >= leaves : random.share() < arrives));
    if (step % SEASONS === 0) years.push(lit);
  }
  return new Archipelago({ years, barren });
}
/** The share of the islets that are inhabited, over the last years. */
export function inhabited({ years, barren }) {
  const last = years.slice(-SETTLED);
  return last.reduce((sum, lit) => sum + lit.filter(Boolean).length, 0) / (last.length * barren.length);
}
