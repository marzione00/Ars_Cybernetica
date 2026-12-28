// The end of a turn: everybody feeds and the air changes, who lives well multiplies and who lives badly withdraws, the
// viruses find the densest population, the volcano breathes and the star grows.
import { has } from './mutations.mjs';
import {
  COLDEST,
  FALLS,
  GROWS,
  HOTTEST,
  LANDS,
  MANY,
  NEAR,
  SPECIES,
  lives,
  roomIn,
  total,
  vigour,
  warmth,
} from './rules.mjs';

const [ASLEEP, HALF] = [0.3, 0.5]; // how much a species at rest still feeds; how much of a gas can go in a turn
const GAS = 4; // carbon of an eruption
const DEEP = 6; // iron that rises from the bottom of the sea
const DEADLY = 0.15; // the vigour below which a place empties faster, where the laws want it
const QUICK = 0.6; // the vigour above which a colony is born, for who divides easily
const MEMORY = 2; // turns

/** Whether a colony of a species is born or dies where it lives with this vigour, if it is not at rest: 1, -1 or 0. */
export const fate = (strength, match, species) =>
  strength >= (has(match, species, 'division') ? QUICK : GROWS) ? 1 : strength < FALLS ? -1 : 0;
/** Whether the last colony of a place survives there as a spore. */
const dormant = (match, species, place, many) =>
  many === 1 && match.grounds[place] === 'mud' && has(match, species, 'spores');

/** Births and deaths. The room of a place goes first to who lives best in it. It also gives what each species works. */
function peopled(match) {
  const life = lives(match);
  const living = match.living.slice();
  const work = SPECIES.map(() => 0);
  for (const place of LANDS) {
    let room = roomIn(match, place);
    const born = [];
    for (let species = 0; species < MANY; species++) {
      const many = match.living[place * MANY + species];
      if (!many) continue;
      const strength = vigour(match, species, place, life[species]);
      work[species] += many * strength;
      const change = match.resting[species] ? 0 : fate(strength, match, species);
      if (change > 0) born.push([strength, species]);
      if (change < 0 && !dormant(match, species, place, many)) {
        const gone = Math.min(many, strength < DEADLY ? match.law.deaths : 1);
        living[place * MANY + species] -= gone;
        room += gone;
      }
    }
    for (const [, species] of born.sort((a, b) => b[0] - a[0]).slice(0, room))
      living[place * MANY + species] += 1;
  }
  return { living, work };
}
/** The densest population of the island is halved, and its survivors remember the virus for a while. */
function infected(match, living) {
  const immune = match.immune.map(turns => Math.max(0, turns - 1));
  let [most, where] = [match.law.dense - 1, null];
  if (match.rules.viruses)
    living.forEach((many, i) => {
      if (many > most && !match.immune[i % MANY] && !has(match, i % MANY, 'biofilm'))
        [most, where] = [many, i];
    });
  if (where === null) return { immune, sick: null };
  living[where] = Math.floor(living[where] / 2);
  immune[where % MANY] = MEMORY;
  return { immune, sick: { place: Math.floor(where / MANY), species: where % MANY } };
}
/** What passes through the air. When something is scarce, those who feed on it share it. */
function exchanged(match, work) {
  const air = { ...match.air };
  const asked = {};
  const wants = work.map((done, species) => done * match.law.pace * (match.resting[species] ? ASLEEP : 1));
  SPECIES.forEach(({ eats }, species) => (asked[eats] = (asked[eats] ?? 0) + wants[species]));
  let clouds = 0;
  SPECIES.forEach(({ eats, gives }, species) => {
    const share = asked[eats] ? Math.min(1, (match.air[eats] * HALF) / asked[eats]) : 0;
    const amount = wants[species] * share;
    air[eats] -= amount;
    if (gives === 'clouds') clouds += amount;
    else air[gives] += amount;
  });
  return { air, clouds };
}
/** The iron of the sea takes the oxygen as long as it lasts; what is left burns the methane. It changes the air, and
 *  tells how much iron is left and how much oxygen it has bound. */
function oxidized({ law, iron, air: before }, air, risen) {
  if (!law.iron) return {};
  let left = iron + risen;
  // What rises from the bottom takes even the oxygen that was already in the air.
  const bound = Math.min(
    left,
    Math.max(0, air.oxygen - before.oxygen) * law.binding + Math.min(risen, before.oxygen),
  );
  air.oxygen -= bound;
  left -= bound;
  const burnt = air.methane * Math.min(0.6, law.burning * air.oxygen);
  air.methane -= burnt;
  air.carbon += burnt;
  air.oxygen -= Math.min(air.oxygen, burnt * 0.5);
  return { iron: left, bound };
}
/** A tide: the driest territory beside most lagoons becomes a lagoon. */
function flooded(match) {
  let [most, where] = [0, null];
  for (const place of LANDS) {
    if (match.grounds[place] === 'water') continue;
    const wet = NEAR[place].filter(one => match.grounds[one] === 'water').length;
    if (wet > most) [most, where] = [wet, place];
  }
  return where === null ? {} : { grounds: match.grounds.with(where, 'water'), wet: where };
}
/** What a reader knows of the end of this turn: in a scenario the signs are told, elsewhere nobody can foresee them. */
export const awaited = match => (match.law.signs ? breathe(match) : breathe(match, null));
/** eruption: what the volcano does; who looks ahead does not know it, and gives null. */
export function breathe(match, eruption = match.eruptions[match.turn]) {
  const { law } = match;
  const { living, work } = peopled(match);
  const { air, clouds } = exchanged(match, work);
  const sea = oxidized(match, air, eruption === 'upwelling' ? DEEP : 0);
  air.carbon += law.leak + (eruption === 'gas' ? GAS : 0);
  const next = {
    ...match,
    ...infected(match, living),
    ...sea,
    wet: null, // the territory that a tide has taken
    ...(eruption === 'tide' && flooded(match)),
    ...{ living, air, clouds, turn: match.turn + 1, ash: eruption === 'ash' },
    resting: SPECIES.map(() => false),
  };
  next.scores = match.scores.map((score, species) => score + total(next, species));
  const now = warmth(next);
  if (now < COLDEST) next.over = 'frozen';
  else if (now > HOTTEST) next.over = 'burnt';
  else if (law.person !== undefined && !total(next, law.person)) next.over = 'lost';
  else if (next.turn === law.turns) next.over = 'lasted';
  return next;
}
