// Species that live on one another. Prey and predators that pursue each other from place to place, after the mites of
// Huffaker (1958), and communities whose species are joined at random (May, 1972; Allesina and Tang, 2012).
import { spectrum } from './spectrum.mjs';
import { Pursuit, Webs } from './values.mjs';

const WEEKS = 200; // for which a pursuit is followed
const PARTS = 4; // steps in a week
/** The steps of a pursuit, for the cost of a program. */
export const STEPS = WEEKS * PARTS;

const NOTHING = 0;
const PREY = 1;
const BOTH = 2;
const shareOf = (places, kind) => places.filter(one => one === kind).length / places.length;
/**
 * So many places. An empty one receives the prey at the rate «reach», if they lived alone in all of the others; where
 * the prey are, the predators arrive at the rate «chase», if they were in all of the others; where both are, the prey
 * are finished at the rate «spent», and the predators starve. At the beginning half of the places have the prey, and
 * one in ten the predators too.
 */
export function pursuit({ n, reach, chase, spent }, random) {
  const hunted = Math.max(1, Math.round(n / 10));
  let places = Array.from({ length: n }, (_, i) => (i < hunted ? BOTH : i < n / 2 ? PREY : NOTHING));
  for (let i = n - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [places[i], places[j]] = [places[j], places[i]];
  }
  const weeks = [places];
  for (let step = 1; step <= STEPS; step++) {
    const moves = [reach * shareOf(places, PREY), chase * shareOf(places, BOTH), spent];
    const chances = moves.map(rate => 1 - Math.exp(-rate / PARTS));
    places = places.map(kind => (random.share() < chances[kind] ? (kind + 1) % 3 : kind));
    if (step % PARTS === 0) weeks.push(places);
  }
  return new Pursuit({ weeks });
}
export const inhabited = weeks => weeks.map(places => shareOf(places, PREY) + shareOf(places, BOTH));
export const pursued = weeks => weeks.map(places => shareOf(places, BOTH));
/** The weeks for which there have been predators somewhere. */
export const lasting = ({ weeks }) => {
  const end = weeks.findIndex(places => !places.includes(BOTH));
  return end < 0 ? weeks.length - 1 : end;
};

export const DRAWN = 40; // communities that are formed each time
const normal = random =>
  Math.sqrt(-2 * Math.log(1 - random.share())) * Math.cos(2 * Math.PI * random.share());
/**
 * One community: each species, by itself, returns to its rest. Two of them are joined with probability «joined», and act
 * on one another with a strength that is drawn at random; in a share «hunts» of the pairs one gains what the other
 * loses, and in the others the two effects have nothing to do with each other.
 */
function community({ size, joined, strength, hunts }, random) {
  const matrix = Array.from({ length: size }, (_, i) =>
    Array.from({ length: size }, (_, j) => (i === j ? -1 : 0)),
  );
  const links = [];
  for (let a = 0; a < size; a++)
    for (let b = a + 1; b < size; b++) {
      if (random.share() >= joined) continue;
      const hunt = random.share() < hunts;
      const [one, other] = [strength * normal(random), strength * normal(random)];
      matrix[a][b] = one;
      matrix[b][a] = hunt ? -Math.sign(one) * Math.abs(other) : other;
      links.push([a, b, hunt]);
    }
  const values = spectrum(matrix);
  return { links, values, steady: values.every(([real]) => real < 0) };
}
/** Many communities made by the same rules, and the ellipse around −1 in which their eigenvalues gather. */
export function webs(rules, random) {
  const { size, joined, strength, hunts } = rules;
  const wide = strength * Math.sqrt(size * joined);
  const lean = (2 / Math.PI) * hunts; // how much the effect on one is the opposite of the effect on the other
  return new Webs({
    size,
    all: Array.from({ length: DRAWN }, () => community(rules, random)),
    axes: [wide * (1 - lean), wide * (1 + lean)],
  });
}
export const steady = ({ all }) => all.filter(one => one.steady).length / all.length;
