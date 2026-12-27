// What the simulations of the office give, on hundreds of repetitions that would keep a page waiting. The tests repeat
// them and compare (tests/unit/chapter-07.test.mjs). When nothing else is said the office has 100 detectors with r = 8,
// 4 days of trial and 14 on duty; the island has 60 cards, each one in half a copy a day; a stranger comes in 5 copies.

/** Days of trial, share on trial, false alarms in a day. */
export const TRIALS = [
  [1, 0.168, 4.98],
  [2, 0.259, 2.46],
  [3, 0.32, 1.28],
  [4, 0.362, 0.7],
  [6, 0.423, 0.23],
  [10, 0.51, 0.03],
];
/** The share of strangers never discovered after one arrival, two, three: detectors replaced, or always the same. */
export const NEVER = {
  replaced: [0.355, 0.238, 0.165, 0.118, 0.088, 0.066, 0.054, 0.043, 0.033, 0.026],
  same: [0.277, 0.276, 0.275, 0.275, 0.275, 0.275, 0.275, 0.276, 0.276, 0.276],
};
/** Days between two arrivals of the same stranger, share of arrivals discovered without memory and with 20 places. */
export const HABIT = [
  [64, 0.645, 0.94],
  [32, 0.639, 0.97],
  [16, 0.602, 0.981],
  [8, 0.527, 0.98],
  [4, 0.402, 0.956],
  [2, 0.221, 0.86],
  [1, 0.052, 0.329],
  [0.5, 0.002, 0.005],
];
// From here on three copies are needed for an alarm; of three strangers that arrive two are among ten that come back,
// and one is new.
/** Share of the island's cards replaced in a day, share of returning strangers discovered without memory and with it. */
export const RECALL = [
  [0, 0.611, 0.941],
  [0.0025, 0.613, 0.851],
  [0.005, 0.616, 0.803],
  [0.01, 0.621, 0.742],
  [0.02, 0.619, 0.685],
  [0.03, 0.617, 0.648],
  [0.05, 0.615, 0.623],
];
/** With one card in a hundred replaced each day, for 1, 2, 3… copies: false alarms in a day, strangers discovered. */
export const BALANCE = {
  forgetful: [
    [1.37, 0.639],
    [0.85, 0.646],
    [0.29, 0.627],
    [0.07, 0.541],
    [0.02, 0.427],
    [0, 0.296],
  ],
  mindful: [
    [1.35, 0.737],
    [0.88, 0.729],
    [0.37, 0.71],
    [0.17, 0.644],
    [0.1, 0.549],
    [0.07, 0.436],
  ],
};
