// The rock between the tides, with the rules of the figure of chapter 12: a dozen species that need a place, the mussels
// that spread over all of the others, the starfish that feed on the mussels.
import { SHORE } from './land.mjs';

export const EMPTY = 0;
export const MUSSEL = 1; // then the other species, algae and small animals
export const KINDS = 12;
const HUNGER = 0.85; // of the mussels, taken in a season where the starfish are all there
const HIGH = 0.062; // how far inside the island the starfish climb: above there the tide leaves them dry for too long
const DEATH = 0.06;
const SPREAD = 0.4;
const CREEP = 2; // places that the mussels of one try in a season
const YOUNG = 1 / 90; // of any species that is around, for each place, in a season
const ROOM = 14; // places for each starfish

export const fullStars = world => Math.max(4, Math.round(world.land.shore.length / ROOM));
/** Who dies in a season, or is eaten. */
function lose(world) {
  const { rock, random, land, stars } = world;
  const hunger = HUNGER * Math.min(1, stars.length / fullStars(world));
  for (const k of land.shore) {
    if (!rock[k]) continue;
    const reached = rock[k] === MUSSEL && land.list[k].inside < HIGH;
    if (random.share() < DEATH || (reached && random.share() < hunger)) rock[k] = EMPTY;
  }
}
/** Who spreads to the places around: the mussels also over the others. */
function spread(world) {
  const { rock, random, land } = world;
  for (const k of land.shore) {
    const kind = rock[k];
    if (!kind || (kind !== MUSSEL && random.share() >= SPREAD)) continue;
    for (let i = 0; i < (kind === MUSSEL ? CREEP : 1); i++) {
      const there = land.near[k * 6 + random.below(6)];
      const free = there >= 0 && land.kind[there] === SHORE && (kind === MUSSEL || !rock[there]);
      if (free) rock[there] = kind;
    }
  }
}
/** The sea brings the young of those that have already come. */
function rain(world) {
  const { rock, random, land, settled } = world;
  const known = [...settled];
  for (let i = 0; i < land.shore.length * YOUNG && known.length; i++) {
    const k = land.shore[random.below(land.shore.length)];
    if (!rock[k]) rock[k] = known[random.below(known.length)];
  }
}
/** A season between the tides. */
export function tide(world) {
  lose(world);
  spread(world);
  rain(world);
  feed(world);
}
/** The starfish walk along the shore; they multiply where there are mussels, and starve without them. */
function feed(world) {
  const { stars, rock, random, land } = world;
  if (!stars.length) return;
  for (const star of stars) {
    const there = land.near[star.k * 6 + random.below(6)];
    if (there >= 0 && land.kind[there] === SHORE && (rock[there] === MUSSEL || random.share() < 0.4))
      star.k = there;
  }
  const mussels = land.shore.filter(k => rock[k] === MUSSEL).length;
  const most = Math.min(fullStars(world), mussels);
  if (stars.length < most && random.share() < 0.4) stars.push({ k: stars[random.below(stars.length)].k });
  if (stars.length > most && random.share() < 0.2) stars.pop();
}
/** Somebody reaches the rock: the algae with the small animals, or the mussels. */
export function settle(world, mussels, count = 6, from) {
  const { land, random, rock } = world;
  const { shore, list } = land;
  const far = k => (from === undefined ? 0 : Math.hypot(list[k].x - list[from].x, list[k].z - list[from].z));
  const places = from === undefined ? shore : [...shore].sort((a, b) => far(a) - far(b)).slice(0, 14);
  const kinds = mussels ? [MUSSEL] : Array.from({ length: KINDS - 1 }, (_, i) => i + 2);
  for (const kind of kinds) world.settled.add(kind);
  for (let i = 0; i < count * (mussels ? 1 : 2); i++)
    rock[places[random.below(places.length)]] = kinds[random.below(kinds.length)];
}
