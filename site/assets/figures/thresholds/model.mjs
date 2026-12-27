// The balance of heat of a planet whose ice sends back the light (Budyko and Sellers, 1969; Nicolis and Prigogine,
// equation 6.7), for the figures of chapter 14. Temperatures are in kelvins inside, in degrees outside.

const [SUNLIGHT, STEFAN] = [1361, 5.67e-8];
export const LEAK = 0.61; // the share of the heat of the ground that reaches space
const [ICY, CLEAR, MIDDLE, WIDTH] = [0.7, 0.3, 265, 5];
export const CAPACITY = 10; // watts for each square metre, during a year, that warm it by one degree
const ZERO = 273;

/** The share of light sent back at a temperature: that of ice, that of sea and land, or something in between. */
export const albedo = degrees => ICY - (ICY - CLEAR) / (1 + Math.exp(-(degrees + ZERO - MIDDLE) / WIDTH));
export const absorbed = (degrees, light = 1) => (SUNLIGHT / 4) * light * (1 - albedo(degrees));
export const emitted = (degrees, leak = LEAK) => leak * STEFAN * (degrees + ZERO) ** 4;
/** The speed of the temperature, in degrees a year. */
export const rate =
  ({ light = 1, leak = LEAK } = {}) =>
  ([degrees]) => [(absorbed(degrees, light) - emitted(degrees, leak)) / CAPACITY];

/** The temperatures at which the balance is even, and whether it returns there after a small disturbance. */
export function balances({ light = 1, leak = LEAK } = {}) {
  const speed = degrees => absorbed(degrees, light) - emitted(degrees, leak);
  const list = [];
  for (let degrees = -120; degrees < 80; degrees += 0.05) {
    let [low, high] = [degrees, degrees + 0.05];
    if (speed(low) > 0 === speed(high) > 0) continue;
    const stable = speed(low) > 0;
    for (let i = 0; i < 30; i++) {
      const middle = (low + high) / 2;
      if (speed(middle) > 0 === stable) low = middle;
      else high = middle;
    }
    list.push({ degrees: low, stable });
  }
  return list;
}
/** The light that balances a temperature. */
const lightAt = (degrees, leak = LEAK) => emitted(degrees, leak) / absorbed(degrees);
/** The share of heat that must escape for a temperature to be balanced. */
const leakAt = (degrees, light = 1) => absorbed(degrees, light) / emitted(degrees, 1);
/** The least and the greatest value of a function between two temperatures, with their places. */
function bounds(f, from, to) {
  let [least, most] = [
    [from, f(from)],
    [from, f(from)],
  ];
  for (let degrees = from; degrees <= to; degrees += 0.01) {
    const value = f(degrees);
    if (value < least[1]) least = [degrees, value];
    if (value > most[1]) most = [degrees, value];
  }
  return { least, most };
}
/** Where the warm state ends while the light fades, and where the frozen one ends while it grows. */
export const FOLDS = {
  warm: bounds(lightAt, -8, 30).least,
  cold: bounds(lightAt, -40, -8).most,
};
/** The share of escaping heat at which a frozen planet melts. */
export const MELTING = bounds(leakAt, -40, -8).least;
/** Watts for each doubling of the carbon dioxide. */
export const DOUBLING = 3.7;
/** How many doublings lower the escaping heat to a given share, at a temperature. */
export const doublings = (leak, degrees) => ((LEAK - leak) * emitted(degrees, 1)) / DOUBLING;
/** Years in which a small disturbance becomes e times smaller, near a stable temperature. */
export function slowness(degrees, light) {
  const by = 0.01;
  const speed = d => rate({ light })([d])[0];
  return (-2 * by) / (speed(degrees + by) - speed(degrees - by));
}
