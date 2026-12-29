// Scale insects that live on broom and oaks, and ladybirds that live on scale insects: a pursuit from place to place, as
// on the oranges of Huffaker (chapter 12). They are too small to be counted: a place has them, or it has not.
import { ground } from './land.mjs';
import { BARE, BROOM, OAK } from './species.mjs';
import { STEPS } from './plants.mjs';

const CLEAN = 0;
export const [SCALES, HUNTED] = [1, 2];
const REACH = 4; // times a year that scale insects reach another plant
const TRIES = 2; // plants that the ladybirds of a place look at in a season
const SPENT = 0.3; // times a year that they have eaten all of a place
const WIND = 0.12; // of the scale insects that move, those that a thread carries far away
const FLIES = 0.2; // of the ladybirds
const SHIELDED = 0.3; // of the places where there were both, those where some scale insects survive a spray
const HARM = 0.42; // of a plant, in a year
const within = rate => 1 - Math.exp(-rate / STEPS); // the probability of what happens so many times a year, in a season
const host = ({ plant, mass }, k) => (plant[k] === BROOM || plant[k] === OAK) && mass[k] > 0.18;

/** A place that the insects of another one can reach, or −1. */
function reached({ random, land }, k, far) {
  const { grown, near } = land;
  const there = random.share() < far ? grown[random.below(grown.length)] : near[k * 6 + random.below(6)];
  return ground(land, there) ? there : -1;
}
/** Scale insects harm their plant, and go to another one. */
function suck(world, k) {
  const { pest, mass, plant, random } = world;
  mass[k] -= HARM / STEPS;
  if (mass[k] < 0.1) [plant[k], mass[k], pest[k]] = [BARE, 0, CLEAN];
  if (random.share() >= within(REACH)) return;
  const there = reached(world, k, WIND);
  if (there >= 0 && !pest[there] && host(world, there)) pest[there] = SCALES;
}
/** Ladybirds look for scale insects around them, until there are none left where they are. */
function chase(world, k) {
  const { pest, random } = world;
  for (let i = 0; i < TRIES; i++) {
    const there = reached(world, k, FLIES);
    if (pest[there] === SCALES) pest[there] = HUNTED;
  }
  if (random.share() < within(SPENT)) pest[k] = CLEAN;
}
/** A season of both. */
export function pursue(world) {
  const { pest, land } = world;
  if (!world.infested) return;
  const before = land.grown.filter(k => pest[k]);
  for (const k of before)
    if (!host(world, k)) pest[k] = CLEAN;
    else if (pest[k] === HUNTED) chase(world, k);
    else suck(world, k);
  world.infested = before.length > 0;
}
/** Puts some of them near a place: scale insects on plants, ladybirds where the scale insects are. */
export function infest(world, kind, from) {
  const { land, pest, random } = world;
  const fit = kind === SCALES ? k => !pest[k] && host(world, k) : k => pest[k] === SCALES;
  const places = land.grown.filter(fit);
  if (!places.length) return false;
  const { list } = land;
  const far = k => (from === undefined ? 0 : Math.hypot(list[k].x - list[from].x, list[k].z - list[from].z));
  const close = from === undefined ? places : places.sort((a, b) => far(a) - far(b)).slice(0, 12);
  for (let i = 0; i < 5; i++) pest[close[random.below(close.length)]] = kind;
  world.infested = true;
  return true;
}
/** An insecticide: it kills all of the ladybirds, and leaves most of the scale insects under their shields of wax. */
export function spray(world) {
  const { pest, random, land } = world;
  for (const k of land.grown) if (pest[k] === HUNTED) pest[k] = random.share() < SHIELDED ? SCALES : CLEAN;
}
