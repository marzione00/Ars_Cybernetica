// How often units connected at random are stable: ten thousand apparatuses for each point of STABLE, four thousand for
// each point of JOINED; tests/unit/chapter-02.test.mjs draws some of them again.

/** Strength of the connections → [units, share]. */
export const STABLE = {
  1: [
    [2, 1],
    [3, 0.952],
    [4, 0.867],
    [5, 0.753],
    [6, 0.625],
    [7, 0.487],
    [8, 0.351],
    [9, 0.229],
    [10, 0.133],
  ],
  2: [
    [2, 0.794],
    [3, 0.619],
    [4, 0.404],
    [5, 0.223],
    [6, 0.109],
    [7, 0.04],
    [8, 0.014],
    [9, 0.003],
    [10, 0.001],
  ],
  3: [
    [2, 0.673],
    [3, 0.424],
    [4, 0.201],
    [5, 0.08],
    [6, 0.026],
    [7, 0.005],
    [8, 0.001],
    [9, 0],
    [10, 0],
  ],
};
/** Units → the share of stable apparatuses when each connection exists with probability 0, 0.1, … 1. */
export const JOINED = {
  4: [1, 0.988, 0.952, 0.891, 0.809, 0.731, 0.643, 0.565, 0.517, 0.451, 0.413],
  8: [1, 0.927, 0.719, 0.465, 0.256, 0.153, 0.086, 0.049, 0.03, 0.016, 0.015],
  12: [1, 0.797, 0.323, 0.075, 0.015, 0.003, 0.001, 0, 0, 0, 0],
};
/** The share for groups of two, four and eight units with connections of strength two: sixty thousand for each. */
export const GROUPS = { 2: 0.8, 4: 0.404, 8: 0.013 };
