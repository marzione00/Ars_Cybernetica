// What the figures of chapter 18 show after long calculations; tests/unit/chapter-18.test.mjs repeats them.

/** Mean attempts before an apparatus with so many units, each joined to all the others, is stable. */
export const UNITS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
/** By trying whole apparatuses at random. */
export const CHANCE = [1.25, 1.61, 2.47, 4.51, 9.77, 24.6, 77, 290, 1370, 7700];
/** By making ten copies of one, each with a connection changed, and by keeping the best copy. */
export const COPIES = [1.29, 2.33, 5.93, 12.7, 26, 48.7, 85.7, 146, 242, 400];
/** The share of stable apparatuses when each unit is joined, on average, to only one of the others. */
export const SPARSE = { 8: 0.85, 24: 0.81 };

/** How many positions out of sixteen match the card, on average, every twenty rounds; the card changes at round 200. */
export const MATCHES = {
  all: [
    8, 9.8, 10.6, 11.1, 11.5, 11.8, 12, 12.2, 12.4, 12.6, 8, 9.4, 10, 10.5, 10.8, 11.1, 11.3, 11.5, 11.7,
    11.9, 12,
  ],
  still: [
    8, 9.8, 10.6, 11.1, 11.5, 11.8, 12.1, 12.3, 12.4, 12.6, 7.9, 9.2, 9.8, 10.1, 10.3, 10.5, 10.6, 10.7, 10.7,
    10.8, 10.8,
  ],
  blind: [8, 7.9, 7.9, 7.9, 7.9, 7.9, 7.9, 7.9, 7.9, 8, 8.1, 8.1, 8.1, 8.1, 8.1, 8.1, 8.1, 8.1, 8, 8.1, 8.1],
  barren: [8, 9, 9.2, 9.3, 9.3, 9.3, 9.3, 9.3, 9.4, 9.4, 8, 9, 9.2, 9.3, 9.3, 9.3, 9.3, 9.3, 9.4, 9.4, 9.4],
};

/** The share of the planets still habitable that is lost in the next three hundred million years, by their age. */
export const LOST = {
  chance: [0.121, 0.235, 0.244, 0.241, 0.245, 0.245, 0.241, 0.245, 0.246, 0.247],
  mixed: [0.399, 0.375, 0.289, 0.239, 0.206, 0.175, 0.163, 0.147, 0.133, 0.116],
};
/** The share still habitable after one, two and three thousand million years. */
export const HABITABLE = { chance: [0.475, 0.187, 0.073], mixed: [0.248, 0.12, 0.073] };
