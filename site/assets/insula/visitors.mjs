// Who comes to the island and who is taken away from it: for each species, how it settles near a place, or anywhere, and
// how it disappears.
import { distant, landing } from './beasts.mjs';
import { ground } from './land.mjs';
import { HUNTED, SCALES, infest } from './pests.mjs';
import { sow } from './plants.mjs';
import { MUSSEL, fullStars, settle } from './shore.mjs';
import { BARE, GREEN, OAK } from './species.mjs';

const [GOATS, DOGS, STARS] = [10, 6, 4]; // how many arrive together
const COLONY = 6; // stones of the rock that a new species covers
const REACH = 8; // places from the point where the starfish are put

/** A place near a point, or any place if there is none. */
function nearby({ land, random }, at) {
  const { grown, near } = land;
  if (at === undefined) return grown[random.below(grown.length)];
  let k = at;
  for (let i = 0; i < 3; i++) {
    const next = near[k * 6 + random.below(6)];
    if (next >= 0) k = next;
  }
  return ground(land, k) ? k : at;
}
const group = (world, many, at, one) =>
  Array.from({ length: many }, () => ({ k: nearby(world, at), ...one }));
/** Seeds: many more take root where a hand has put them. */
function plant(world, kind, at) {
  let settled = 0;
  for (let i = 0; i < (at === undefined ? 4 : 10); i++)
    settled += sow(world, nearby(world, at), kind, at !== undefined && kind !== OAK);
  return settled > 0;
}
/** The starfish stay only where there are mussels, and as many as the shore can feed. */
function stars(world, at) {
  const { land, random, rock } = world;
  if (world.stars.length >= fullStars(world) || !land.shore.some(k => rock[k] === MUSSEL)) return false;
  const places = at === undefined ? land.shore : land.shore.filter(k => distant(land, k, at) < REACH);
  if (!places.length) return false;
  world.stars.push(...Array.from({ length: STARS }, () => ({ k: places[random.below(places.length)] })));
  return true;
}
/** Each one says, with false, that nobody has settled. */
const COME = {
  goat: (world, at) => world.goats.push(...group(world, GOATS, at, { fat: 0.6, age: 2 })),
  dog: (world, at) => world.dogs.push(...group(world, DOGS, at)),
  gull: landing,
  scale: (world, at) => infest(world, SCALES, at),
  ladybird: (world, at) => infest(world, HUNTED, at),
  alga: (world, at) => settle(world, false, COLONY, at),
  mussel: (world, at) => settle(world, true, COLONY, at),
  star: stars,
};
/** Brings a species to the island, near a place if one is given; it says whether somebody has settled. */
export function settleOn(world, name, at) {
  const kind = GREEN.indexOf(name) + 1;
  return (kind ? plant(world, kind, at) : COME[name](world, at)) !== false;
}

/** Whoever answers to a test disappears from the places of the rock, and no longer sends its young. */
function clean({ land, rock, settled }, test) {
  for (const k of land.shore) if (test(rock[k])) rock[k] = 0;
  for (const kind of [...settled]) if (test(kind)) settled.delete(kind);
}
const GO = {
  goat: world => (world.goats = []),
  dog: world => (world.dogs = []),
  gull: ({ nests }) => nests.clear(),
  star: world => (world.stars = []),
  scale: ({ pest }) => pest.fill(0),
  ladybird({ land, pest }) {
    for (const k of land.grown) if (pest[k] === HUNTED) pest[k] = SCALES;
  },
  alga: world => clean(world, kind => kind > MUSSEL),
  mussel: world => clean(world, kind => kind === MUSSEL),
};
/** Takes a species away from the whole island, with the seeds that wait in the soil. */
export function takeAway(world, name) {
  const kind = GREEN.indexOf(name) + 1;
  if (!kind) return void GO[name](world);
  const { land, plant: plants, mass, buried } = world;
  for (const k of land.grown) if (plants[k] === kind) [plants[k], mass[k]] = [BARE, 0];
  buried.delete(kind);
  return undefined;
}
