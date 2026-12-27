// The end of a turn: everybody feeds and the air changes, who lives well multiplies and who lives badly withdraws, the
// viruses find the densest population, the volcano breathes and the star grows.
import {
  COLDEST,
  FALLS,
  GROWS,
  HOTTEST,
  LANDS,
  MANY,
  ROOM,
  SPECIES,
  TURNS,
  crowd,
  lives,
  total,
  vigour,
  warmth,
} from './rules.mjs';

const PACE = 0.3; // what a colony in full vigour transforms in a turn
const [ASLEEP, HALF] = [0.3, 0.5]; // how much a species at rest still feeds; how much of a gas can go in a turn
const [LEAK, GAS] = [1.5, 4]; // carbon that the volcano gives off at every turn, and that of an eruption
const DENSE = 5; // colonies of a species in a place that are enough for an epidemic
const MEMORY = 2; // turns

/** Whether a colony is born or dies, in a place, for a species that is not at rest: 1, -1 or 0. */
export const fate = strength => (strength >= GROWS ? 1 : strength < FALLS ? -1 : 0);

/** Births and deaths. The room of a place goes first to who lives best in it. It also gives what each species works. */
function peopled(match) {
  const life = lives(match);
  const living = match.living.slice();
  const work = SPECIES.map(() => 0);
  for (const place of LANDS) {
    let room = ROOM - crowd(match, place);
    const born = [];
    for (let species = 0; species < MANY; species++) {
      const many = match.living[place * MANY + species];
      if (!many) continue;
      const strength = vigour(match, species, place, life[species]);
      work[species] += many * strength;
      const change = match.resting[species] ? 0 : fate(strength);
      if (change > 0) born.push([strength, species]);
      if (change < 0) {
        living[place * MANY + species] -= 1;
        room += 1;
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
  let [most, where] = [DENSE - 1, null];
  if (match.rules.viruses)
    living.forEach((many, i) => {
      if (many > most && !match.immune[i % MANY]) [most, where] = [many, i];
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
  const wants = work.map((done, species) => done * PACE * (match.resting[species] ? ASLEEP : 1));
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
/** eruption: what the volcano does; who looks ahead does not know it, and gives null. */
export function breathe(match, eruption = match.eruptions[match.turn]) {
  const { living, work } = peopled(match);
  const { air, clouds } = exchanged(match, work);
  air.carbon += LEAK + (eruption === 'gas' ? GAS : 0);
  const next = {
    ...match,
    ...infected(match, living),
    ...{ living, air, clouds, turn: match.turn + 1, ash: eruption === 'ash' },
    resting: SPECIES.map(() => false),
  };
  next.scores = match.scores.map((score, species) => score + total(next, species));
  const now = warmth(next);
  if (now < COLDEST) next.over = 'frozen';
  else if (now > HOTTEST) next.over = 'burnt';
  else if (next.turn === TURNS) next.over = 'lasted';
  return next;
}
