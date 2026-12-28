// The end of a turn: everybody feeds and the air changes, who lives well multiplies and who lives badly withdraws, the
// viruses find the densest population, the volcano breathes and the star grows.
import { generator } from '../system/random.mjs';
import { has } from './mutations.mjs';
import {
  AROUND,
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
/** The densest population of the island, among those that a virus can find: [how many, where], or nothing. */
function densest(match, living, among) {
  let [most, where] = [match.law.dense - 1, null];
  living.forEach((many, i) => {
    const species = i % MANY;
    if (many > most && among(species) && !match.immune[species] && !has(match, species, 'biofilm'))
      [most, where] = [many, i];
  });
  return where;
}
/** Where the virus of an age without rest strikes: the most widespread species, in the place where it is densest. */
function hunted(match, living) {
  const sums = SPECIES.map((_, species) => living.reduce((a, v, i) => a + (i % MANY === species ? v : 0), 0));
  const most = Math.max(...sums);
  const loose = { ...match, immune: match.immune.map(() => 0), law: { ...match.law, dense: 2 } };
  return densest(loose, living, species => sums[species] === most);
}
/** The densest population of the island is halved, and its survivors remember the virus for a while. In an age without
 *  rest it disappears, together with a colony in every place nearby. */
function infected(match, living) {
  const immune = match.immune.map(turns => Math.max(0, turns - 1));
  const { hunts } = match.law;
  const where = !match.rules.viruses
    ? null
    : hunts
      ? hunted(match, living)
      : densest(match, living, () => true);
  if (where === null) return { immune, sick: null };
  const [place, species] = [Math.floor(where / MANY), where % MANY];
  living[where] = hunts ? 0 : Math.floor(living[where] / 2);
  if (hunts)
    for (const next of NEAR[place]) if (living[next * MANY + species]) living[next * MANY + species] -= 1;
  immune[species] = MEMORY;
  return { immune, sick: { place, species } };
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
function oxidized({ law, iron = 0, air: before }, air, risen) {
  if (!law.burning) return {};
  let left = iron + risen;
  // What rises from the bottom takes even the oxygen that was already in the air.
  const bound = Math.min(
    left,
    Math.max(0, air.oxygen - before.oxygen) * (law.binding ?? 0) + Math.min(risen, before.oxygen),
  );
  air.oxygen -= bound;
  left -= bound;
  const burnt = air.methane * Math.min(0.6, law.burning * air.oxygen);
  air.methane -= burnt;
  air.carbon += burnt;
  air.oxygen -= Math.min(air.oxygen, burnt * 0.5);
  return law.iron ? { iron: left, bound } : {};
}

// ---- What strikes a territory
/** The driest territory beside most lagoons, which a tide takes. */
function lowest({ grounds }) {
  let [most, where] = [0, null];
  for (const place of LANDS) {
    if (grounds[place] === 'water') continue;
    const wet = NEAR[place].filter(one => grounds[one] === 'water').length;
    if (wet > most) [most, where] = [wet, place];
  }
  return where;
}
const drawn = (match, places) =>
  places[generator(match.seed * 613 + match.turn).below(places.length)] ?? null;
/** The territory that each sign takes, or null where there is none. The next flow of lava finds a side of the Typhon that
 *  is not stone yet; the asteroid falls far from the shore. */
const AIMS = {
  tide: lowest,
  lava: match =>
    drawn(
      match,
      AROUND.filter(place => match.grounds[place] !== 'stone'),
    ),
  impact: match =>
    drawn(
      match,
      LANDS.filter(place => NEAR[place].length === 6),
    ),
};
/** The territory that is threatened at the end of this turn: in a scenario everybody knows it. */
export const threatened = match =>
  match.law.signs && !match.over ? (AIMS[match.eruptions[match.turn]]?.(match) ?? null) : null;
/** What a sign leaves of the territory that it takes, and of those nearby. It changes who lives there. */
function struck(match, sign, living) {
  const place = AIMS[sign]?.(match) ?? null;
  if (place === null) return { struck: null };
  if (sign !== 'tide') living.fill(0, place * MANY, (place + 1) * MANY);
  if (sign === 'impact')
    for (const next of NEAR[place])
      for (let i = next * MANY; i < (next + 1) * MANY; i++) living[i] = Math.floor(living[i] / 2);
  return { struck: place, grounds: match.grounds.with(place, sign === 'lava' ? 'stone' : 'water') };
}
/** Whether the island is covered with ice after a turn: it begins under a temperature, and ends only above a higher one. */
function frozen({ ice }, next) {
  if (!ice) return {};
  return { iced: warmth({ ...next, iced: false }) < (next.iced ? ice.thaw : ice.below) };
}

/** What a reader knows of the end of this turn: in a scenario the signs are told, elsewhere nobody can foresee them. */
export const awaited = match => (match.law.signs ? breathe(match) : breathe(match, null));
/** eruption: what the volcano does; who looks ahead does not know it, and gives null. */
export function breathe(match, eruption = match.eruptions[match.turn]) {
  const { law } = match;
  const { living, work } = peopled(match);
  const { air, clouds } = exchanged(match, work);
  const sea = oxidized(match, air, eruption === 'upwelling' ? DEEP : 0);
  air.carbon += law.leak + (law.rising ?? 0) * match.turn + (eruption === 'gas' ? GAS : 0);
  if (eruption === 'lava') {
    air.carbon += law.lava.carbon;
    air.oxygen = Math.max(0, air.oxygen - law.lava.oxygen);
  }
  const next = {
    ...match,
    ...infected(match, living),
    ...struck(match, eruption, living),
    ...sea,
    ...{ living, air, clouds, turn: match.turn + 1, ash: eruption === 'ash' || eruption === 'impact' },
    resting: SPECIES.map(() => false),
  };
  Object.assign(next, frozen(law, next));
  next.scores = match.scores.map((score, species) => score + total(next, species));
  const now = warmth(next);
  if (now < COLDEST) next.over = 'frozen';
  else if (now > HOTTEST) next.over = 'burnt';
  else if (law.person !== undefined && !total(next, law.person)) next.over = 'lost';
  else if (next.turn === law.turns) next.over = 'lasted';
  return next;
}
