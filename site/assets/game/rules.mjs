// «Coabitanti»: six species live on the territories of an island. Each feeds on what others leave in the air, and the air
// is the same for everybody. Here are the island, the climate, and how well a species lives in a place. The rules know
// nothing about the page; a match is a plain object, and whatever happens gives a new one.
import { generator } from '../system/random.mjs';
import { CLASSIC } from './laws.mjs';
import { has } from './mutations.mjs';

export const [COLDEST, HOTTEST] = [0, 40]; // degrees: outside, everybody loses
export const ROOM = 6; // the most colonies that a territory can hold
export const [GROWS, FALLS] = [0.72, 0.45]; // the vigour above which a colony is born, and below which one dies
const WARMS = { carbon: 1, methane: 2 }; // degrees for each unit of a gas
const [SHADE, ASH] = [1.4, 5]; // degrees taken away by a unit of clouds, and by the ash of the volcano
const [TOLERANCE, HARDY] = [14, 22]; // degrees from the preferred temperature at which a species stops, or with a pigment
const FRUGAL = 0.6; // how much of the food is enough, for who is content with little
const STRANGE = 0.7; // how well one lives on a ground that is not one's own
const COMPANY = 1.25; // how much better, beside those with whom one exchanges something

/** Every species transforms something into something else, and prefers a ground; light: it lives of the light. */
export const SPECIES = [
  { name: 'viridia', eats: 'carbon', gives: 'oxygen', ground: 'water', light: true },
  { name: 'anhela', eats: 'oxygen', gives: 'carbon', ground: 'meadow' },
  { name: 'fermenta', eats: 'carbon', gives: 'methane', ground: 'mud' },
  { name: 'messoria', eats: 'methane', gives: 'carbon', ground: 'stone' },
  { name: 'textoria', eats: 'carbon', gives: 'salts', ground: 'stone' },
  { name: 'nubilia', eats: 'salts', gives: 'clouds', ground: 'water' },
];
export const MANY = SPECIES.length;
const GROUNDS = ['water', 'meadow', 'mud', 'stone'];
export const GASES = ['carbon', 'oxygen', 'methane', 'salts'];

// ---- The island: 37 territories, by their two coordinates; the one in the middle is the volcano
const RADIUS = 3;
export const PLACES = [];
for (let q = -RADIUS; q <= RADIUS; q++)
  for (let r = Math.max(-RADIUS, -q - RADIUS); r <= Math.min(RADIUS, RADIUS - q); r++) PLACES.push([q, r]);
export const VOLCANO = PLACES.findIndex(([q, r]) => !q && !r);
export const LANDS = PLACES.map((_, place) => place).filter(place => place !== VOLCANO);
const apart = ([q, r], [a, b]) => Math.max(Math.abs(a - q), Math.abs(b - r), Math.abs(a + b - q - r));
export const NEAR = PLACES.map((one, i) => LANDS.filter(j => i !== VOLCANO && apart(one, PLACES[j]) === 1));
/** The territories around the volcano. */
export const AROUND = LANDS.filter(place => apart(PLACES[VOLCANO], PLACES[place]) === 1);
const CORNERS = LANDS.filter(place => {
  const [q, r] = PLACES[place];
  return [q, r, -q - r].filter(far => Math.abs(far) === RADIUS).length === 2;
});

// ---- Who lives where: living holds the colonies of the six species in the first place, then in the second, and so on
export const colonies = (match, place, species) => match.living[place * MANY + species];
/** How many colonies there are in a territory, and for how many there is still room. */
export const crowd = (match, place) => {
  let sum = 0;
  for (let species = 0; species < MANY; species++) sum += match.living[place * MANY + species];
  return sum;
};
export const roomIn = (match, place) => match.law.room - crowd(match, place);
export const total = (match, species) => {
  let sum = 0;
  for (let i = species; i < match.living.length; i += MANY) sum += match.living[i];
  return sum;
};
export const homes = (match, species) => LANDS.filter(place => colonies(match, place, species));
/** Whether one of the two feeds on what the other leaves. */
export const linked = (a, b) =>
  a !== b && (SPECIES[a].eats === SPECIES[b].gives || SPECIES[b].eats === SPECIES[a].gives);

// ---- The climate, and the life that it allows
export const warmth = ({ air, turn, clouds, ash, iced, rules, law }) =>
  law.mild +
  WARMS.carbon * (air.carbon - law.start.carbon) +
  WARMS.methane * (air.methane - law.start.methane) +
  law.star * turn -
  (rules.clouds ? SHADE * clouds : 0) -
  (ash ? ASH : 0) -
  (iced ? law.ice.chill : 0);
const food = (match, species) => {
  const { eats, light } = SPECIES[species];
  const { enough, dark = 1 } = match.law;
  const wanted = enough[eats] * (has(match, species, 'thrift') ? FRUGAL : 1);
  return Math.min(1, match.air[eats] / wanted) * (light && match.ash ? dark : 1);
};
/** How well a species bears the temperature: one where it prefers it, zero at the limit of its tolerance. */
function comfort(match, species, now = warmth(match)) {
  const away = now - match.best[species];
  const limit = away < 0 && has(match, species, 'pigment') ? HARDY : TOLERANCE;
  return Math.max(0, 1 - (away / limit) ** 2);
}
/** Whether the oxygen harms a species: some have a remedy, and in some ages it is enough to merge with who breathes. */
function poisoned(match, species) {
  const { poison, refuge } = match.law;
  if (!poison?.of.includes(species) || has(match, species, 'catalase')) return false;
  return !(refuge && SPECIES[match.unions[species]]?.eats === 'oxygen');
}
/** What is left of the vigour of a species where the oxygen is a poison for it: the mud shelters from it. */
function spared(match, species, place) {
  const { poison } = match.law;
  if (!poisoned(match, species)) return 1;
  const harm = Math.min(1, Math.max(0, (match.air.oxygen - poison.from) / (poison.to - poison.from)));
  return 1 - harm * (match.grounds[place] === poison.shelter ? poison.sheltered : 1);
}
/** What does not depend on the place: food and temperature together, for each species. */
export function lives(match) {
  const now = warmth(match);
  return SPECIES.map((_, species) => food(match, species) * comfort(match, species, now));
}
/** Whether a ground is that of a species, or that of the one with which it has merged. */
const own = (match, species, place) =>
  has(match, species, 'mat') ||
  [species, match.unions[species]].some(one => SPECIES[one]?.ground === match.grounds[place]);
const accompanied = (match, species, place) =>
  match.unions[species] !== null ||
  SPECIES.some((_, other) => colonies(match, place, other) > 0 && linked(species, other));
/** How well a species lives in a place. life: its number among those that lives() gives. */
export const vigour = (match, species, place, life) =>
  life *
  (own(match, species, place) ? 1 : STRANGE) *
  (accompanied(match, species, place) ? COMPANY : 1) *
  spared(match, species, place);

// ---- The beginning
function shuffled(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
/** What the volcano will do at the end of each turn: a gas that warms, ash that cools, or nothing. */
const eruptionsOf = (random, turns) =>
  Array.from({ length: turns }, () => {
    const chance = random.share();
    return chance < 0.25 ? 'gas' : chance < 0.4 ? 'ash' : null;
  });
/** The territories of a scenario, by how many of each ground it wants. */
const deckOf = grounds => Object.entries(grounds).flatMap(([ground, many]) => Array(many).fill(ground));
/** A new match. best: the temperature that each species prefers; rules: whether clouds cool, whether viruses spread. */
export function begin({ seed = 1, best, rules, law = CLASSIC } = {}) {
  const random = generator(seed);
  const deck = shuffled(
    law.grounds ? deckOf(law.grounds) : LANDS.map((_, i) => GROUNDS[i % GROUNDS.length]),
    random,
  );
  const grounds = PLACES.map((_, place) => (place === VOLCANO ? 'volcano' : deck.pop()));
  const living = new Uint8Array(PLACES.length * MANY);
  // Every species begins in a corner of the island, on its own ground, and in a territory nearby.
  shuffled(CORNERS, random).forEach((corner, species) => {
    if (!law.present.includes(species)) return;
    grounds[corner] = SPECIES[species].ground;
    const other = NEAR[corner][random.below(NEAR[corner].length)];
    for (const place of [corner, other]) living[place * MANY + species] = 2;
  });
  return {
    seed,
    law,
    turn: 0,
    rules: { clouds: true, viruses: true, ...rules },
    grounds,
    living,
    air: { ...law.start },
    clouds: 0,
    ash: false,
    eruptions: law.signs ?? eruptionsOf(random, law.turns), // what the volcano and the sea do at the end of each turn
    best: best ?? law.best ?? SPECIES.map(() => 12 + random.below(13)),
    lots: shuffled(SPECIES.keys(), random), // who chooses first, when the points are equal
    scores: SPECIES.map(() => 0),
    unions: SPECIES.map(() => null),
    resting: SPECIES.map(() => false),
    immune: SPECIES.map(() => 0), // turns during which the survivors of an epidemic remember the virus
    sick: null, // where the last epidemic was, and of whom
    over: null,
    ...(law.talents && { traits: law.talents }),
    ...(law.iron && { iron: law.iron }),
    ...(law.ice && { iced: law.ice.begins }),
  };
}
