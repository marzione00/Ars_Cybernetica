// The animals of the slopes: goats that graze, dogs that hunt them, gulls that nest on the coast and leave there what
// they have eaten in the sea.
import { BARE, OAK, PLANTS } from './species.mjs';
import { CRAG } from './land.mjs';
import { STEPS } from './plants.mjs';

const LEFT = 0.1; // of a plant, what a goat cannot reach
const MEALS = 3; // in a season, each one in a place
const LOOKS = 5; // places that a goat considers for each of them
const PACES = 4; // between a place and the next one
const RUNS = 14; // the places that a frightened goat can cross
const BITE = 0.5; // of a place, at most, at a meal
const NEED = 0.95; // of a place, in a season
const THIN = 0.45; // under this share of its fat a goat can die in a season, the more easily the thinner it is
const OLD = 11; // years
/** A dog takes at most one goat in a season; where the goats are «half» it takes one every two seasons (chapter 12). */
const DOGS = { half: 60, gain: 0.12, loss: 0.2 };
const GULLS = { grows: 0.28, dies: 0.06, leaves: 0.05 };

const wander = ({ land, random }, from) => {
  let k = from;
  for (let i = 0; i < PACES; i++) {
    const next = land.near[k * 6 + random.below(6)];
    if (next >= 0 && land.kind[next] < 2) k = next;
  }
  return k;
};
const taste = ({ plant, mass }, k) =>
  plant[k] === BARE ? 0 : PLANTS[plant[k]].food * Math.max(0, mass[k] - LEFT);
/** Where a goat goes: the best of the places that it has looked at. */
function pasture(world, from) {
  let best = from;
  for (let i = 0; i < LOOKS; i++) {
    const k = wander(world, from);
    if (taste(world, k) > taste(world, best)) best = k;
  }
  return best;
}
/** How often a goat that has eaten goes back to the crags: the more often, the more dogs there are for each goat. */
const caution = ({ dogs, goats }) =>
  dogs.length ? Math.min(0.92, 0.3 + (2 * dogs.length) / goats.length) : 0;
/** The way to the nearest crag, as far as a goat can go. */
function hide({ land }, from) {
  let k = from;
  for (let i = 0; i < RUNS && land.climb[k]; i++)
    for (let side = 0; side < 6; side++) {
      const there = land.near[k * 6 + side];
      if (there >= 0 && land.climb[there] < land.climb[k]) {
        k = there;
        break;
      }
    }
  return k;
}
/** A season of the goats. It gives how many have been taken by the hunters. */
export function graze(world) {
  const { mass, plant, random, hunting } = world;
  const spring = world.season === 1;
  const young = [];
  const careful = caution(world);
  let taken = 0;
  world.goats = world.goats.filter(goat => {
    for (let i = 0; i < MEALS; i++) {
      goat.k = pasture(world, goat.k);
      const eaten = Math.min(BITE, taste(world, goat.k));
      if (eaten) mass[goat.k] -= eaten / Math.max(0.3, PLANTS[plant[goat.k]].food);
      goat.fat += eaten / 2;
    }
    goat.fat = Math.min(1, goat.fat - NEED / 2);
    goat.age += 1 / STEPS;
    if (goat.fat > THIN && random.share() < careful) goat.k = hide(world, goat.k);
    if (random.share() < 0.7 * (1 - goat.fat / THIN)) return false;
    if (goat.age > OLD && random.share() < 0.12) return false;
    if (spring && goat.age > 1 && random.share() < 0.9 * goat.fat) {
      young.push({ k: goat.k, fat: 0.5, age: 0 });
      goat.fat -= 0.2;
    }
    if (hunting && random.share() < 1 - (1 - hunting) ** (1 / STEPS)) {
      taken++;
      return false;
    }
    return true;
  });
  world.goats.push(...young);
  return taken;
}
/** A season of the dogs. */
export function hunt(world) {
  const { random, land, refuge } = world;
  const puppies = [];
  world.dogs = world.dogs.filter(dog => {
    dog.k = wander(world, dog.k);
    const free = refuge ? world.goats.filter(goat => land.kind[goat.k] !== CRAG) : world.goats;
    if (free.length && random.share() < free.length / (free.length + DOGS.half)) {
      const prey = free[random.below(free.length)];
      world.goats.splice(world.goats.indexOf(prey), 1);
      dog.k = prey.k;
      if (random.share() < DOGS.gain) puppies.push({ k: prey.k });
    }
    return random.share() >= DOGS.loss / STEPS;
  });
  world.dogs.push(...puppies);
}
/** A season of the gulls: every nest feeds the soil around it. */
export function nest(world) {
  const { random, land, plant, soil } = world;
  const { coast, near } = land;
  const free = k => plant[k] !== OAK && !world.nests.has(k);
  const born = [];
  for (const k of world.nests) {
    for (const there of [k, near[k * 6 + random.below(6)]])
      if (there >= 0 && land.kind[there] < 2) soil[there] = Math.min(1.6, soil[there] + GULLS.leaves / STEPS);
    if (random.share() < GULLS.dies / STEPS || plant[k] === OAK) world.nests.delete(k);
    else if (random.share() < GULLS.grows / STEPS) {
      const there = random.share() < 0.3 ? coast[random.below(coast.length)] : wander(world, k);
      if (
        free(there) &&
        land.list[there].inside < 0.3 &&
        random.share() < 1 - (2 * world.nests.size) / coast.length
      )
        born.push(there);
    }
  }
  for (const k of born) world.nests.add(k);
}
/** Where new gulls can settle. */
export function landing(world, near) {
  const { land, random, plant } = world;
  const places = near === undefined ? land.coast : land.coast.filter(k => distant(land, k, near) < 6);
  const free = places.filter(k => plant[k] !== OAK);
  for (let i = 0; i < 3 && free.length; i++) world.nests.add(free[random.below(free.length)]);
}
export const distant = ({ list }, a, b) => Math.hypot(list[a].x - list[b].x, list[a].z - list[b].z);
