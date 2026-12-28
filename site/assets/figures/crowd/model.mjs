// The models and the counts of the chapter on populations. The goats of Galatea, the largest of the Nereids, grow by at
// most 0.4 a year, and there is grass for 400 of them.
const RATE = 0.4; // of growth, a year
export const ROOM = 400; // goats
export const QUOTA = 36; // goats taken in a year
export const PART = 0.2; // of those present, taken in a year

/** How many goats an islet gains in a year, before any are taken. */
export const gain = goats => RATE * goats * (1 - goats / ROOM);
/** The two numbers at which a fixed quota is equal to the gain: below the first the goats disappear. */
export const balances = (quota = QUOTA) => {
  const half = Math.sqrt(1 - (4 * quota) / (RATE * ROOM));
  return [(ROOM * (1 - half)) / 2, (ROOM * (1 + half)) / 2];
};

const STEPS = 100; // in a year
/** The goats when their growth answers to those of some years before: [years, goats], ten times a year. */
export function delayed(delay, years, first = 200) {
  const late = Math.round(delay * STEPS);
  const goats = [first];
  for (let i = 0; i < years * STEPS; i++) {
    const before = goats[Math.max(0, i - late)];
    goats.push(goats[i] * Math.exp((RATE * (1 - before / ROOM)) / STEPS));
  }
  return goats.map((n, i) => [i / STEPS, n]).filter((_, i) => i % 10 === 0);
}

/** Animals with one generation a year, as a share of those for which there is room (Ricker, 1954). */
const next = (x, rate) => x * Math.exp(rate * (1 - x));
/** The values between which they go on moving, after many years. */
export function visited(rate, years = 48) {
  let x = 0.3;
  for (let i = 0; i < 1500; i++) x = next(x, rate);
  const seen = new Set();
  for (let i = 0; i < years; i++) {
    x = next(x, rate);
    seen.add(Math.round(x * 100) / 100);
  }
  return [...seen];
}

/** What a colony of shearwaters gains in a year: the gulls take the more from each nest, the fewer the nests are. */
export const colony = pairs => 0.2 * pairs * (1 - pairs / 1000) - (30 * pairs) / (pairs + 50);
/** The number below which a colony shrinks, and the one at which it settles. */
export const RESTS = [-1, 1].map(side => (950 + side * Math.sqrt(950 ** 2 - 4 * 100000)) / 2);

/** The formula of von Foerster, Mora and Amiot (1960): the inhabitants of the Earth, in thousands of millions. */
export const DOOMSDAY = 2026.87;
export const doomsday = year => 179 / (DOOMSDAY - year) ** 0.99;
/** The inhabitants of the Earth, in thousands of millions (United Nations, 2024; before 1950 the usual estimates). */
export const PEOPLE = [
  [1750, 0.79],
  [1800, 0.98],
  [1850, 1.26],
  [1900, 1.65],
  [1950, 2.49],
  [1960, 3.02],
  [1970, 3.69],
  [1980, 4.45],
  [1990, 5.33],
  [2000, 6.17],
  [2010, 7.02],
  [2020, 7.89],
  [2026, 8.3],
];
/** The curve of Pearl and Reed (1920) for the inhabitants of the United States, in millions, and the censuses. */
export const pearl = year => 2.9303009 / (0.014854 + Math.exp(-0.0313395 * (year - 1780)));
export const CENSUSES = [
  3.9, 5.3, 7.2, 9.6, 12.9, 17.1, 23.2, 31.4, 38.6, 50.2, 63.0, 76.2, 92.2, 106.0, 123.2, 132.2, 151.3, 179.3,
  203.2, 226.5, 248.7, 281.4, 308.7, 331.4,
].map((millions, i) => [1790 + 10 * i, millions]);

/** Two counts that ended badly: the reindeer of St Matthew Island, the heath hens of Martha’s Vineyard. */
export const REINDEER = [
  [1944, 29],
  [1957, 1350],
  [1963, 6000],
  [1966, 42],
];
export const HENS = [
  [1908, 50],
  [1916, 2000],
  [1920, 600],
  [1927, 13],
  [1928, 1],
];
