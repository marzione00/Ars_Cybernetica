// What the simulations give, for the figures of chapter 10; tests/unit/chapter-10.test.mjs works part of it out again.

/**
 * Planets followed a hundred times each: the share that lasts none, from 1 to 10 times, from 11 to 20 and so on. In both
 * cases about seven histories in a hundred reach the end.
 */
export const LASTING = {
  // Two thousand planets without feedbacks, with accidents of 10.
  chance: [0.001, 0.911, 0.088, 0, 0, 0, 0, 0, 0, 0, 0],
  // Four thousand planets with feedbacks of 20 and accidents of 15.
  mixed: [0.547, 0.264, 0.065, 0.042, 0.027, 0.021, 0.014, 0.011, 0.005, 0.003, 0.002],
};
/**
 * Planets without feedbacks that have lasted to the end: how much the temperature has changed on average in the
 * following era, by the band of ten degrees where it was. From forty thousand planets.
 */
export const RETURN = [8.6, 4.5, 1.9, 0, -1.8, -4.5, -8.3];
