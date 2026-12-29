// The plants of the island: how they grow, form soil, die, send seeds, burn.
import { ground } from './land.mjs';
import { BARE, BROOM, ENTERS, FERN, GRASS, LICHEN, OAK, PLANTS } from './species.mjs';

export const STEPS = 4; // in a year
const WASH = 0.012; // of the soil of a bare place, carried away in a year
const SEEDLING = 0.08; // what a seed covers at the beginning
const WEAK = 0.14; // a plant that covers less than this gives its place to any other
const FAR = 0.06; // of the seeds, those that the wind carries anywhere
const BURIED = 1 / 900; // of the places, those where a seed of each kind comes out of the soil in a season
const GROWN = 0.5; // an oak that covers more than this can survive a fire
const ROOTS = 0.12; // what is left of the grass after a fire

/** Whether a seed takes a place, and what follows. */
export function sow(world, place, kind, sure = false) {
  const { plant, mass, soil, random } = world;
  const there = plant[place];
  if (there === kind || soil[place] < 0.45 * PLANTS[kind].need) return false;
  const chance = mass[place] < WEAK && there !== OAK ? 1 : ENTERS[kind][there];
  if (!sure && random.share() >= chance) return false;
  plant[place] = kind;
  mass[place] = SEEDLING;
  if (kind !== OAK) world.buried.add(kind);
  return true;
}
/** How fast a plant grows where so much rain falls, in metres a year. */
const moist = rain => Math.min(1.25, rain / (rain + 0.5) / 0.75);
/** How much of its place an oak can cover: where it rains too little the canopy opens, and fire can pass. */
const canopy = rain => Math.max(0.1, 1 - 0.28 / rain ** 2);

/** A season of every plant. */
export function grow(world) {
  const { plant, mass, soil, random, land, rain, fertile } = world;
  const { grown, near } = land;
  const [wet, shade] = [moist(rain), canopy(rain)];
  for (const k of grown) {
    const kind = plant[k];
    soil[k] -= (WASH * soil[k] * (1 - mass[k])) / STEPS;
    if (kind === BARE) continue;
    const { need, grows, forms, seeds, lives } = PLANTS[kind];
    const rate = (grows * wet * (need ? soil[k] / (soil[k] + need) : 1)) / STEPS;
    mass[k] = Math.max(0, mass[k] + rate * ((kind === OAK ? shade : 1) - mass[k]) - 0.01 / STEPS);
    soil[k] += (fertile * forms * mass[k] * (1 - soil[k] / 2)) / STEPS;
    if (random.share() < 1 / (lives * STEPS)) {
      [plant[k], mass[k]] = [BARE, 0];
      continue;
    }
    if (random.share() >= (seeds * mass[k]) / STEPS) continue;
    const there = random.share() < FAR ? grown[random.below(grown.length)] : near[k * 6 + random.below(6)];
    if (ground(land, there)) sow(world, there, kind);
  }
  // Except the acorns, the seeds of what has lived here wait in the soil.
  for (const kind of world.buried)
    for (let i = 0; i < grown.length * BURIED; i++) sow(world, grown[random.below(grown.length)], kind);
}

/** How often lightning strikes something dry, in a year. */
export const dryness = rain => 0.75 * Math.min(1, Math.max(0, (2.75 - rain) / 1.6));
/** What a fire leaves of a place. */
function burnt(world, k) {
  const { plant, mass, fire, random } = world;
  const kind = plant[k];
  fire[k] = STEPS;
  if (kind === GRASS || kind === FERN) mass[k] = Math.min(mass[k], ROOTS);
  else if (kind === BROOM || mass[k] < GROWN || random.share() < 0.12) [plant[k], mass[k]] = [BARE, 0];
}
const catches = ({ plant, mass }, k) => {
  const kind = plant[k];
  if (kind === BARE || kind === LICHEN) return 0;
  return kind === OAK && mass[k] < GROWN ? 0.6 : PLANTS[kind].burns * Math.min(1, 1.4 * mass[k]);
};
/** A fire that starts from a place, and runs as long as it finds something to burn; it gives how much has burnt. */
export function ignite(world, from) {
  const { land, random } = world;
  if (!catches(world, from)) return 0;
  const seen = new Set([from]);
  const list = [from];
  for (let i = 0; i < list.length; i++) {
    for (let side = 0; side < 6; side++) {
      const there = land.near[list[i] * 6 + side];
      if (!ground(land, there) || seen.has(there)) continue;
      if (random.share() < catches(world, there)) {
        seen.add(there);
        list.push(there);
      }
    }
  }
  for (const k of list) burnt(world, k);
  return list.length;
}
