// What the simulations give, for the figures of chapter 3; tests/unit/chapter-03.test.mjs works some of it out again.

/** Four hundred networks of 400 lamps: how many watched → the difference that is left, when it has spread at all. */
export const SPREAD = { 1: 0, 2: 0.122, 3: 0.379, 4: 0.458, 5: 0.481 };
/** The share of those networks in which one lamp touched changes more than one lamp in twenty, sixty strokes later. */
export const OFTEN = { 1: 0, 2: 0.05, 3: 0.56, 4: 0.8, 5: 0.88 };
/** How high a species with 24 traits climbs on a still landscape, for each number of links: means of 300 climbs. */
export const SUMMITS = [
  [0, 0.665],
  [2, 0.71],
  [4, 0.713],
  [8, 0.694],
  [12, 0.674],
  [16, 0.659],
  [20, 0.639],
  [23, 0.623],
];
/** The same in the simulations of Kauffman, with 96 traits (The Origins of Order, table 2.1). */
export const BOOK = [
  [0, 0.66],
  [2, 0.71],
  [4, 0.7],
  [8, 0.68],
  [16, 0.66],
];
