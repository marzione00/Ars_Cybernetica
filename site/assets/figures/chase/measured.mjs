// What a thousand races of two species with 24 traits give for each pair of values; tests/unit/chapter-08.test.mjs works
// some of them out again. BOOK is what Kauffman read in his own, over two hundred races (The Origins of Order, figure 6.4).

/** The mean fitness of the pairs that are still running after 250 generations, in the last 83: K → [C, fitness]. */
export const HEIGHTS = {
  2: [
    [4, 0.614],
    [6, 0.58],
    [8, 0.561],
    [12, 0.541],
    [16, 0.529],
    [20, 0.522],
    [24, 0.519],
  ],
  8: [
    [4, 0.641],
    [6, 0.616],
    [8, 0.594],
    [12, 0.565],
    [16, 0.55],
    [20, 0.539],
    [24, 0.532],
  ],
  16: [
    [4, 0.626],
    [6, 0.614],
    [8, 0.603],
    [12, 0.582],
    [16, 0.568],
    [20, 0.555],
    [24, 0.547],
  ],
};
export const BOOK = {
  2: [
    [8, 0.582],
    [20, 0.542],
  ],
  8: [
    [8, 0.613],
    [20, 0.56],
  ],
  16: [
    [8, 0.62],
    [20, 0.574],
  ],
};
/** The share of the pairs that are still running, every hundred generations up to a thousand: C → K → shares. */
export const RUNNING = {
  1: {
    2: [1, 0.987, 0.827, 0.549, 0.344, 0.197, 0.124, 0.068, 0.045, 0.032, 0.03],
    8: [1, 0.847, 0.516, 0.268, 0.14, 0.075, 0.036, 0.017, 0.008, 0.005, 0.005],
    16: [1, 0.57, 0.233, 0.087, 0.039, 0.014, 0.003, 0.002, 0.001, 0.001, 0.001],
  },
  8: {
    2: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    8: [1, 0.99, 0.976, 0.97, 0.953, 0.934, 0.92, 0.911, 0.904, 0.893, 0.885],
    16: [1, 0.862, 0.684, 0.54, 0.44, 0.371, 0.307, 0.252, 0.201, 0.167, 0.145],
  },
};
