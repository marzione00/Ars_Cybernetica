// The laws of an island: how many turns a match lasts, what its air holds at the beginning, how strong its star is, who
// lives there. A free match follows the first; a scenario has laws of its own, a sea that takes the oxygen, and goals.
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
/**
 * The Great Oxidation. Viridia, which a reader governs, gives off oxygen; at first the iron of the sea takes it, and when
 * the iron is over it burns the methane that keeps the island warm, and poisons who has never met it. The numbers were
 * sought with some thousands of matches: who only rests lets the island burn, who only spreads seldom gets what the goals
 * ask, and who looks far ahead almost always does.
 */
const OXIDATION = {
  id: 'oxidation',
  seed: 68,
  turns: 10,
  mild: 24,
  star: 0.56,
  leak: 3.9,
  pace: 0.39,
  start: { carbon: 27, oxygen: 4, methane: 19, salts: 0 },
  enough: { carbon: 21, oxygen: 9, methane: 9, salts: 9 },
  present: [0, 1, 2, 3],
  room: 4,
  dense: 4,
  deaths: 2,
  person: 0,
  best: [18, 19, 24, 22, 0, 0],
  grounds: { water: 11, stone: 12, mud: 8, meadow: 5 },
  talents: [['bloom'], ['roaming'], ['spores'], ['mat'], [], []],
  mutations: [1, 4, 7], // turns, from 0, that begin with a choice
  signs: ['quiet', 'gas', 'upwelling', 'quiet', 'tide', 'ash', 'gas', 'upwelling', 'ash', 'quiet'],
  binding: 0.82, // how much of the new oxygen the iron takes, as long as there is some
  burning: 0.023, // how much of the methane a unit of oxygen burns in a turn
  poison: { of: [2, 3], from: 4, to: 17, shelter: 'mud', sheltered: 0.3 },
  /** How hard it is: iron, the oxygen that the sea can take; breathable, that of an air for everybody; who plays. */
  levels: {
    clement: { iron: 10, breathable: 11, skill: 'keen', players: ['prudent', 'prudent', 'prudent'] },
    uncertain: { iron: 12, breathable: 15, skill: 'keen', players: ['selfish', 'prudent', 'envious'] },
    harsh: { iron: 14, breathable: 17, skill: 'farsighted', players: ['envious', 'envious', 'envious'] },
  },
};
export const SCENARIOS = { oxidation: OXIDATION };
export const LEVELS = ['clement', 'uncertain', 'harsh'];
/** The laws of a scenario at a level, or those of a free match. */
export function lawOf(scenario, level = 'uncertain') {
  if (!scenario) return CLASSIC;
  const { levels, ...law } = SCENARIOS[scenario];
  const { players, ...more } = levels[level];
  // Who does not live on the island needs a player all the same: the lists have a place for every species.
  return { ...law, ...more, players: ['person', ...players, 'selfish', 'selfish'] };
}
