// Who can live on the island. The plants are numbered, because every place has one of them, or none.

/** Lichens, ferns, grass, broom, holm oaks: the later ones need more soil, and cast more shade. */
export const [BARE, LICHEN, FERN, GRASS, BROOM, OAK] = [0, 1, 2, 3, 4, 5];
/**
 * need: the soil at which a plant grows at half of its speed, in decimetres; grows, forms, seeds: how much of a place it
 * covers, how much soil it forms, how many times it sends its seeds, in a year; lives: years, for those that die of age;
 * food: how much a goat likes it; burns: how easily it catches fire.
 */
export const PLANTS = [
  null,
  { need: 0, grows: 0.55, forms: 0.006, seeds: 1.1, lives: Infinity, food: 0, burns: 0 },
  { need: 0.045, grows: 0.7, forms: 0.012, seeds: 1.1, lives: Infinity, food: 0.05, burns: 0.4 },
  { need: 0.1, grows: 2.2, forms: 0.012, seeds: 1.6, lives: Infinity, food: 1, burns: 0.8 },
  { need: 0.12, grows: 0.5, forms: 0.05, seeds: 1.2, lives: 25, food: 0.12, burns: 0.72 },
  { need: 0.3, grows: 0.2, forms: 0.016, seeds: 1, lives: 160, food: 0.35, burns: 0.07 },
];
/** ENTERS[a][b]: how easily a seed of a plant takes the place of another one that is grown. */
export const ENTERS = [
  [],
  [1, 0, 0, 0, 0, 0],
  [1, 0.9, 0, 0, 0, 0],
  [1, 0.9, 0.22, 0, 0, 0],
  [1, 0.5, 0.3, 0.42, 0, 0],
  [0.7, 0.05, 0.16, 0.24, 0.8, 0],
];
/** All of the species, by the names that the page and the experiments use. */
export const SPECIES = [
  'lichen',
  'fern',
  'grass',
  'broom',
  'oak',
  'gull',
  'goat',
  'dog',
  'scale',
  'ladybird',
  'alga',
  'mussel',
  'star',
];
/** The plants among them, in the order of their numbers. */
export const GREEN = SPECIES.slice(0, 5);
/** How often a species reaches by itself an island that is near the coast, in a year. Goats and dogs need a boat. */
export const ARRIVES = {
  ...{ lichen: 6, fern: 2.4, grass: 1.1, broom: 0.8, oak: 0.8, gull: 0.35, goat: 0, dog: 0 },
  ...{ scale: 0.5, ladybird: 0.12, alga: 4, mussel: 1.5, star: 0.5 },
};
