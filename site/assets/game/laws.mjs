// The laws of an island: how many turns a match lasts, what its air holds at the beginning, how strong its star is, who
// lives there. A free match follows the first; a scenario has laws of its own, which are in ages.mjs, and three levels.
import { AGES } from './ages.mjs';

export const CLASSIC = {
  turns: 12,
  mild: 18, // degrees at the beginning
  star: 1.4, // degrees that the star gains in a turn
  leak: 1.5, // carbon that the volcano gives off at every turn
  pace: 0.3, // what a colony in full vigour transforms in a turn
  start: { carbon: 30, oxygen: 28, methane: 10, salts: 11 },
  enough: { carbon: 24, oxygen: 24, methane: 8, salts: 9 }, // how much of a gas is enough for everybody
  present: [0, 1, 2, 3, 4, 5],
  room: 6, // colonies in a territory
  dense: 5, // colonies of a species in a territory that are enough for an epidemic
  deaths: 1, // colonies that a territory loses in a turn, where one can hardly live
};
/** What the scenarios have in common, unless they say otherwise. */
const SCENARIO = {
  turns: 10,
  leak: 2,
  pace: 0.39,
  present: [0, 1, 2, 3, 4, 5],
  room: 4,
  dense: 4,
  deaths: 2,
  talents: [['bloom'], ['roaming'], ['spores'], ['mat'], ['roots'], ['drift']],
  mutations: [1, 4, 7], // turns, from 0, that begin with a choice
};
export const LEVELS = ['clement', 'uncertain', 'harsh'];
export const SCENARIOS = Object.keys(AGES);
/** The laws of a scenario at a level, or those of a free match. */
export function lawOf(scenario, level = 'uncertain') {
  if (!scenario) return CLASSIC;
  const { levels, ...law } = AGES[scenario];
  const { others, ...more } = levels[level];
  const all = { ...SCENARIO, id: scenario, ...law, ...more };
  // The lists have a place for every species, also for those that do not live on the island.
  const neighbours = all.present.filter(species => species !== all.person);
  const players = Array(all.talents.length).fill('selfish');
  neighbours.forEach((species, i) => (players[species] = others[i % others.length]));
  players[all.person] = 'person';
  return { ...all, players };
}
