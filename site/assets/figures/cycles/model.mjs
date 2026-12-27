// The thermostat of the rocks (Walker, Hays and Kasting, 1981), for the figures of chapter 13. Carbon dioxide and the
// weathering of the rocks are in units of their value before industry, time is in millions of years.

export const NOW = 15; // degrees
export const DOUBLING = 3; // degrees for each doubling of the carbon dioxide
const SCALE = 13.7; // degrees for which the weathering grows e times
const DIRECT = 0.3; // how much the weathering depends on the carbon dioxide itself
const RESIDENCE = 0.4; // millions of years in which the volcanoes renew the carbon of the air and of the sea

const LAMBDA = DOUBLING / Math.LN2;
const STRENGTH = DIRECT + LAMBDA / SCALE;
/** What is left of a change in the star, once the rocks have answered. */
export const LEFT = DIRECT / STRENGTH;
/** Degrees gained when the volcanoes, divided by the work of the living, grow e times. */
export const PER_FOLD = LAMBDA / STRENGTH;
/** Millions of years in which a small disturbance becomes e times smaller. */
export const SLOWNESS = RESIDENCE / STRENGTH;

export const degrees = (carbon, star = 0) => NOW + star + LAMBDA * Math.log(carbon);
export const weathering = (warmth, carbon, life = 1) =>
  life * carbon ** DIRECT * Math.exp((warmth - NOW) / SCALE);
/** The carbon dioxide at which the rocks consume what the volcanoes give. */
export const balance = ({ star = 0, volcanoes = 1, life = 1 } = {}) =>
  Math.exp((Math.log(volcanoes / life) - star / SCALE) / STRENGTH);
export const settled = (what = {}) => degrees(balance(what), what.star);
/** The speed of the carbon dioxide, for solve(). */
export const rate =
  ({ star = 0, volcanoes = 1, life = 1 } = {}) =>
  ([carbon]) => [(volcanoes - weathering(degrees(carbon, star), carbon, life)) / RESIDENCE];

/** The light of the Sun so many thousands of millions of years ago, in units of the present one (Gough, 1981). */
export const sun = ago => 1 / (1 + (0.4 * ago) / 4.6);
/** The degrees that a light takes away from the bare balance of heat of the Earth. */
export const dimmed = light => 255 * (light ** 0.25 - 1);
