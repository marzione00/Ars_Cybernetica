// The ten scenarios of «Coabitanti», from the oldest to the last: one species that a reader governs, an island that is not
// like the others, three goals. Where a number is missing, that of laws.mjs is meant. The numbers were sought with some
// thousands of matches for each: tests/unit/ages.test.mjs says what is asked of them.
//
// person: the species of the reader; best: the preferred temperatures; signs: what the volcano and the sky do at the end
// of each turn; goals: those of goals.mjs, with their measures; gauges: what the page keeps in sight; light: how strong
// the star looks. A level changes some of the laws, and says how the neighbours play.
export const AGES = {
  /** A star that gives a quarter of light less. Who makes methane keeps the island warm. */
  faint: {
    seed: 1,
    person: 2,
    turns: 8,
    mild: 11,
    star: 0.2,
    leak: 1.2,
    start: { carbon: 30, oxygen: 2, methane: 8, salts: 0 },
    enough: { carbon: 20, oxygen: 9, methane: 9, salts: 9 },
    present: [0, 2, 3],
    best: [14, 0, 19, 14, 0, 0],
    grounds: { water: 12, stone: 10, mud: 12, meadow: 2 },
    mutations: [2, 5],
    signs: ['quiet', 'gas', 'quiet', 'ash', 'quiet', 'gas', 'ash', 'quiet'],
    gauges: ['heat', 'carbon', 'methane'],
    light: 0.6,
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['warm', 14], ['first']] },
      uncertain: { skill: 'keen', others: ['selfish'], goals: [['alive'], ['warm', 18], ['first']] },
      harsh: { skill: 'farsighted', others: ['envious'], goals: [['alive'], ['warm', 21], ['first']] },
    },
  },
  /**
   * The Great Oxidation. Viridia gives off oxygen; at first the iron of the sea takes it, and when the iron is over it
   * burns the methane that keeps the island warm, and poisons who has never met it.
   */
  oxidation: {
    seed: 68,
    person: 0,
    mild: 24,
    star: 0.56,
    leak: 3.9,
    start: { carbon: 27, oxygen: 4, methane: 19, salts: 0 },
    enough: { carbon: 21, oxygen: 9, methane: 9, salts: 9 },
    present: [0, 1, 2, 3],
    best: [18, 19, 24, 22, 0, 0],
    grounds: { water: 11, stone: 12, mud: 8, meadow: 5 },
    signs: ['quiet', 'gas', 'upwelling', 'quiet', 'tide', 'ash', 'gas', 'upwelling', 'ash', 'quiet'],
    binding: 0.82, // how much of the new oxygen the iron takes, as long as there is some
    burning: 0.023, // how much of the methane a unit of oxygen burns in a turn
    poison: { of: [2, 3], from: 4, to: 17, shelter: 'mud', sheltered: 0.3 },
    gauges: ['heat', 'oxygen', 'iron', 'methane'],
    hazy: true,
    levels: {
      clement: { iron: 10, skill: 'keen', others: ['prudent'], goals: [['alive'], ['air', 11], ['first']] },
      uncertain: {
        ...{ iron: 12, skill: 'keen', others: ['selfish', 'prudent', 'envious'] },
        goals: [['alive'], ['air', 15], ['first']],
      },
      harsh: {
        ...{ iron: 14, skill: 'farsighted', others: ['envious'] },
        goals: [['alive'], ['air', 17], ['first']],
      },
    },
  },
  /** Oxygen for everybody, and a poison for Fermenta, unless it merges with who breathes. */
  union: {
    seed: 1,
    person: 1,
    mild: 20,
    star: 0.7,
    leak: 2.5,
    start: { carbon: 28, oxygen: 13, methane: 8, salts: 0 },
    enough: { carbon: 21, oxygen: 12, methane: 8, salts: 9 },
    present: [0, 1, 2, 3],
    best: [18, 20, 22, 18, 0, 0],
    grounds: { water: 10, stone: 8, mud: 8, meadow: 10 },
    signs: ['quiet', 'quiet', 'gas', 'tide', 'quiet', 'ash', 'gas', 'quiet', 'tide', 'quiet'],
    burning: 0.006,
    poison: { of: [2], from: 5, to: 18, shelter: 'mud', sheltered: 0.5 },
    refuge: true, // who merges with a species that breathes is no longer poisoned
    gauges: ['heat', 'oxygen', 'carbon', 'methane'],
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['merged', 2], ['lands', 12]] },
      uncertain: { skill: 'keen', others: ['selfish'], goals: [['alive'], ['merged', 2], ['first']] },
      harsh: { skill: 'farsighted', others: ['envious'], goals: [['alive'], ['merged', 2], ['first']] },
    },
  },
  /** The ice reflects the light, and an island that has begun to freeze goes on by itself. */
  snowball: {
    seed: 1,
    person: 3,
    mild: 13,
    star: 0.3,
    leak: 3,
    start: { carbon: 24, oxygen: 16, methane: 12, salts: 0 },
    enough: { carbon: 20, oxygen: 14, methane: 9, salts: 9 },
    present: [0, 1, 2, 3],
    best: [13, 15, 17, 14, 0, 0],
    grounds: { water: 12, stone: 12, mud: 7, meadow: 5 },
    signs: ['quiet', 'ash', 'quiet', 'gas', 'quiet', 'ash', 'gas', 'gas', 'quiet', 'quiet'],
    ice: { below: 9, thaw: 15, chill: 6, begins: false }, // degrees at which it begins and ends, degrees that it takes
    gauges: ['heat', 'carbon', 'methane', 'oxygen'],
    light: 0.85,
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['clear'], ['many', 24]] },
      uncertain: { skill: 'keen', others: ['selfish'], goals: [['alive'], ['clear'], ['first']] },
      harsh: { skill: 'farsighted', others: ['envious'], goals: [['alive'], ['clear'], ['first']] },
    },
  },
  /** The roots dissolve the rocks: they take the carbon that keeps the island warm, and may take too much of it. */
  roots: {
    seed: 1,
    person: 4,
    mild: 31,
    star: 0.4,
    leak: 3,
    start: { carbon: 52, oxygen: 18, methane: 4, salts: 6 },
    enough: { carbon: 26, oxygen: 16, methane: 8, salts: 9 },
    present: [0, 1, 4, 5],
    best: [22, 22, 0, 0, 24, 20],
    grounds: { water: 11, stone: 15, mud: 3, meadow: 7 },
    signs: ['quiet', 'gas', 'quiet', 'tide', 'gas', 'quiet', 'ash', 'quiet', 'gas', 'quiet'],
    gauges: ['heat', 'carbon', 'salts', 'oxygen'],
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['mild', 10, 25], ['first']] },
      uncertain: { skill: 'keen', others: ['selfish'], goals: [['alive'], ['mild', 13, 22], ['first']] },
      harsh: { skill: 'farsighted', others: ['envious'], goals: [['alive'], ['mild', 14, 20], ['first']] },
    },
  },
  /** The lava covers the land around the Typhon, warms the air and takes the oxygen. */
  traps: {
    seed: 1,
    person: 1,
    mild: 19,
    star: 0.4,
    leak: 2,
    start: { carbon: 28, oxygen: 26, methane: 6, salts: 9 },
    enough: { carbon: 22, oxygen: 18, methane: 8, salts: 9 },
    best: [20, 20, 22, 20, 21, 21],
    grounds: { water: 11, stone: 8, mud: 7, meadow: 10 },
    signs: ['quiet', 'lava', 'gas', 'lava', 'quiet', 'lava', 'gas', 'lava', 'quiet', 'quiet'],
    lava: { carbon: 7, oxygen: 4 }, // what each flow gives off, and what it takes
    gauges: ['heat', 'oxygen', 'carbon', 'clouds'],
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['all'], ['many', 12]] },
      uncertain: { skill: 'keen', others: ['selfish', 'prudent'], goals: [['alive'], ['all'], ['many', 20]] },
      harsh: { skill: 'keen', others: ['envious'], goals: [['alive'], ['all'], ['many', 26]] },
    },
  },
  /** A stone from the sky, and years of dust in which who lives of light is hungry. */
  impact: {
    seed: 1,
    person: 0,
    mild: 22,
    star: 0.4,
    leak: 2.5,
    start: { carbon: 30, oxygen: 26, methane: 5, salts: 0 },
    enough: { carbon: 22, oxygen: 18, methane: 7, salts: 9 },
    present: [0, 1, 2, 3],
    best: [20, 20, 20, 18, 0, 0],
    grounds: { water: 11, stone: 9, mud: 7, meadow: 9 },
    signs: ['quiet', 'quiet', 'impact', 'ash', 'ash', 'ash', 'quiet', 'gas', 'quiet', 'quiet'],
    dark: 0.3, // how much of the food is left, under the dust, to who lives of light
    gauges: ['heat', 'carbon', 'oxygen', 'methane'],
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['all'], ['many', 20]] },
      uncertain: { skill: 'keen', others: ['selfish'], goals: [['alive'], ['all'], ['first']] },
      harsh: { skill: 'farsighted', others: ['envious'], goals: [['alive'], ['all'], ['first']] },
    },
  },
  /** The virus looks for the most widespread species, and who is ahead has to change to remain there. */
  queen: {
    seed: 1,
    person: 2,
    mild: 20,
    star: 0.6,
    leak: 2,
    start: { carbon: 30, oxygen: 18, methane: 9, salts: 9 },
    enough: { carbon: 22, oxygen: 16, methane: 8, salts: 9 },
    best: [19, 20, 22, 20, 21, 19],
    grounds: { water: 11, stone: 9, mud: 9, meadow: 7 },
    signs: ['quiet', 'quiet', 'gas', 'quiet', 'tide', 'quiet', 'ash', 'quiet', 'gas', 'quiet'],
    mutations: [1, 3, 5, 7],
    hunts: true, // the virus finds the most widespread species where it is densest, and spreads to the places nearby
    gauges: ['heat', 'carbon', 'methane', 'oxygen'],
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['many', 14], ['lands', 8]] },
      uncertain: { skill: 'keen', others: ['selfish'], goals: [['alive'], ['many', 18], ['first']] },
      harsh: { skill: 'keen', others: ['envious'], goals: [['alive'], ['many', 22], ['first']] },
    },
  },
  /** Someone burns what the island had buried, more at every turn. */
  fire: {
    seed: 1,
    person: 4,
    mild: 17,
    star: 0.2,
    leak: 1.5,
    rising: 0.9, // how much more carbon is given off at every turn
    start: { carbon: 28, oxygen: 24, methane: 6, salts: 9 },
    enough: { carbon: 24, oxygen: 18, methane: 8, salts: 9 },
    best: [18, 18, 20, 18, 20, 19],
    grounds: { water: 11, stone: 9, mud: 7, meadow: 9 },
    signs: ['quiet', 'quiet', 'tide', 'quiet', 'ash', 'quiet', 'tide', 'quiet', 'quiet', 'quiet'],
    gauges: ['heat', 'carbon', 'salts', 'clouds'],
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['carbon', 40], ['all']] },
      uncertain: {
        skill: 'keen',
        others: ['selfish', 'prudent'],
        goals: [['alive'], ['carbon', 34], ['all']],
      },
      harsh: { skill: 'keen', others: ['envious'], goals: [['alive'], ['carbon', 30], ['all']] },
    },
  },
  /** The star of the last evenings, which is stronger at every turn. */
  evening: {
    seed: 1,
    person: 5,
    turns: 12,
    mild: 17,
    star: 2.6,
    leak: 1.5,
    start: { carbon: 28, oxygen: 24, methane: 6, salts: 10 },
    enough: { carbon: 18, oxygen: 18, methane: 8, salts: 8 },
    best: [20, 21, 23, 21, 23, 21],
    grounds: { water: 12, stone: 10, mud: 7, meadow: 7 },
    signs: [
      ...['quiet', 'quiet', 'gas', 'quiet', 'ash', 'quiet', 'tide', 'quiet', 'gas', 'quiet', 'ash', 'quiet'],
    ],
    mutations: [1, 4, 7, 10],
    gauges: ['heat', 'salts', 'clouds', 'carbon'],
    light: 1.35,
    levels: {
      clement: { skill: 'keen', others: ['prudent'], goals: [['alive'], ['cool', 34], ['many', 14]] },
      uncertain: { skill: 'keen', others: ['selfish', 'prudent'], goals: [['alive'], ['cool', 30], ['all']] },
      harsh: { skill: 'keen', others: ['envious'], goals: [['alive'], ['cool', 27], ['all']] },
    },
  },
};
