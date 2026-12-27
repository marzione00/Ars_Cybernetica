// «Coabitanti»: four species contend for the hexagons of an island, each feeds on the refuse of another, and the air is
// the same for everybody. The rules know nothing about the page; a match is a plain object, and a move gives a new one.
import { generator } from '../system/random.mjs';

export const TURNS = 14;
export const [COLDEST, HOTTEST] = [0, 40]; // outside, everyone loses
const [BRIGHTER, SHADE, GAS] = [1, 6, 4]; // degrees that the star gains in a turn, those that ash takes away for a turn, carbon of an eruption
const RADIUS = 3;
export const GASES = ['carbon', 'oxygen', 'methane'];
const GROUNDS = ['water', 'meadow', 'mud', 'stone'];

/** Every species transforms a gas into another, and prefers a ground. */
export const SPECIES = [
  { name: 'algae', eats: 'carbon', gives: 'oxygen', ground: 'water' },
  { name: 'breathers', eats: 'oxygen', gives: 'carbon', ground: 'meadow' },
  { name: 'brewers', eats: 'carbon', gives: 'methane', ground: 'mud' },
  { name: 'gleaners', eats: 'methane', gives: 'carbon', ground: 'stone' },
];

// ---- The board: 37 hexagons, by their two coordinates; the one in the middle is the volcano
export const PLACES = [];
for (let q = -RADIUS; q <= RADIUS; q++)
  for (let r = Math.max(-RADIUS, -q - RADIUS); r <= Math.min(RADIUS, RADIUS - q); r++) PLACES.push([q, r]);
export const VOLCANO = PLACES.findIndex(([q, r]) => !q && !r);
export const NEAR = PLACES.map(([q, r], i) =>
  PLACES.flatMap(([a, b], j) => {
    const far = Math.max(Math.abs(a - q), Math.abs(b - r), Math.abs(a + b - q - r));
    return far === 1 && j !== VOLCANO && i !== VOLCANO ? [j] : [];
  }),
);

/** The gases of the air, in units: what a species consumes it gives back as something else. */
const START = { carbon: 24, oxygen: 26, methane: 10 };
/** The temperature: the gases, the star that grows brighter at every turn, the ash. */
export const warmth = ({ gases, turn, ash }) =>
  18 +
  1.35 * (gases.carbon - START.carbon) +
  2.7 * (gases.methane - START.methane) +
  BRIGHTER * turn -
  (ash ? SHADE : 0);

/** A new match. best: the temperature that each species prefers. */
export function begin({ seed = 1, best } = {}) {
  const random = generator(seed);
  const deck = PLACES.map((_, i) => GROUNDS[i % 4]);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const corners = PLACES.flatMap(([q, r], i) => {
    const s = -q - r;
    return [q, r, s].filter(one => Math.abs(one) === RADIUS).length === 2 ? [i] : [];
  });
  const homes = PLACES.map(() => []);
  // Two corners for the first two species, two for the others: opposite trades begin far from each other.
  [0, 3, 1, 5].forEach((corner, species) => {
    const home = corners[corner];
    for (const place of [home, ...NEAR[home].slice(0, 2)]) homes[place].push(species);
  });
  // What the volcano will do at the end of each turn: a gas that warms, ash that cools, or nothing.
  const eruptions = Array.from({ length: TURNS }, () => {
    const chance = random.share();
    return chance < 0.25 ? 'gas' : chance < 0.4 ? 'ash' : null;
  });
  return {
    turn: 0,
    eruptions,
    ash: false,
    grounds: deck,
    homes,
    gases: { ...START },
    best: best ?? SPECIES.map(() => 12 + random.below(13)),
    scores: SPECIES.map(() => 0),
    resting: SPECIES.map(() => false),
    over: null,
  };
}
export const owned = (match, species) =>
  PLACES.flatMap((_, i) => (match.homes[i].includes(species) ? [i] : []));
/** How well a species lives now: its food, and the distance from the temperature that it prefers. */
export function fitness(match, species) {
  const { eats } = SPECIES[species];
  const food = Math.min(1, match.gases[eats] / (eats === 'methane' ? 10 : 24));
  const away = warmth(match) - match.best[species];
  return food * Math.max(0, 1 - (away / 16) ** 2);
}
/** How well it lives in a place: better on its ground, and beside someone who eats its refuse or gives it food. */
export function suited(match, species, place) {
  const own = match.grounds[place] === SPECIES[species].ground ? 1 : 0.7;
  const company = match.homes[place].some(other => other !== species) ? 1.25 : 1;
  return fitness(match, species) * own * company;
}
export const linked = (a, b) => SPECIES[a].eats === SPECIES[b].gives || SPECIES[b].eats === SPECIES[a].gives;

// ---- Moves
/** The places where a species may do something. */
export function targets(match, species, action) {
  const mine = owned(match, species);
  const around = [...new Set(mine.flatMap(place => NEAR[place]))].filter(
    place => !match.homes[place].includes(species),
  );
  const holds = place => match.homes[place];
  if (action === 'spread') return around.filter(place => !holds(place).length);
  if (action === 'contend')
    return around.filter(
      place =>
        holds(place).length === 1 && suited(match, species, place) > suited(match, holds(place)[0], place),
    );
  if (action === 'join')
    return around.filter(place => holds(place).length === 1 && linked(species, holds(place)[0]));
  return [];
}
/** What a species does: { action, places } or { action: 'adapt', toward } or { action: 'rest' }. */
export function move(match, species, { action, places = [], toward = 0 }) {
  const next = { ...match, homes: match.homes, best: match.best, resting: match.resting.slice() };
  next.resting[species] = action === 'rest';
  if (action === 'adapt') {
    next.best = match.best.slice();
    next.best[species] += Math.max(-4, Math.min(4, toward));
  }
  const changed = { spread: 2, contend: 1, join: 1 }[action];
  if (changed) {
    const free = new Set(targets(match, species, action));
    next.homes = match.homes.slice();
    for (const place of places.filter(one => free.has(one)).slice(0, changed))
      next.homes[place] = action === 'join' ? [...match.homes[place], species] : [species];
  }
  return next;
}
/** The end of a turn: everyone feeds, the air changes, who lives badly withdraws, the volcano breathes. eruption: what
 *  the volcano does; who looks ahead does not know it. */
export function close(match, eruption = match.eruptions[match.turn]) {
  const gases = { ...match.gases };
  const lives = SPECIES.map((_, species) => fitness(match, species));
  const scores = match.scores.slice();
  SPECIES.forEach(({ eats, gives }, species) => {
    const places = owned(match, species);
    const work = places.reduce((sum, place) => sum + suited(match, species, place), 0);
    scores[species] += work;
    const amount = Math.min(gases[eats] * 0.5, work * 0.35 * (match.resting[species] ? 0.4 : 1));
    gases[eats] -= amount;
    gases[gives] += amount;
  });
  const homes = match.homes.slice();
  SPECIES.forEach((_, species) => {
    const places = owned({ homes }, species);
    const lost = Math.min(places.length - 1, Math.round(places.length * Math.max(0, 0.45 - lives[species])));
    places
      .sort((a, b) => suited(match, species, a) - suited(match, species, b))
      .slice(0, lost)
      .forEach(place => (homes[place] = homes[place].filter(one => one !== species)));
  });
  if (eruption === 'gas') gases.carbon += GAS;
  const next = { ...match, gases, scores, homes, turn: match.turn + 1, ash: eruption === 'ash' };
  const now = warmth(next);
  if (now < COLDEST || now > HOTTEST) next.over = now < COLDEST ? 'frozen' : 'burnt';
  else if (next.turn === TURNS) next.over = 'lasted';
  return next;
}
