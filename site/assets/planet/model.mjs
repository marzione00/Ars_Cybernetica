// A planet built by the reader: the balance of heat of chapter 17, the rocks and the volcanoes of chapter 16, the daisies
// of chapter 15, the accidents of chapter 14. Time is in millions of years since the birth of the star, carbon dioxide in
// units of its value before industry, temperatures are in degrees.
import { generator } from '../system/random.mjs';

export const [AGE, NOW] = [6000, 4550]; // how long the story lasts, and where our own time stands
export const [COLD, HOT] = [-10, 60]; // outside these mean temperatures the planet is not habitable
const STEP = 0.1;
const [SUNLIGHT, STEFAN, ZERO, LEAK] = [1361, 5.67e-8, 273, 0.61];
const [ICY, CLEAR, MELTING, WIDTH] = [0.7, 0.3, -8, 5]; // the light sent back by ice and by open sea
const [WATTS, MORE] = [10, 0.7]; // for each doubling of the carbon dioxide, vapour included, and how much they increase
const BARE = -40; // what is lost at the most, when the air has almost no carbon dioxide
const [DIRECT, SCALE, RESIDENCE] = [0.3, 13.7, 0.4]; // the rocks, as in chapter 16
const [WILLING, PALE] = [22, 0.05]; // the temperature that daisies prefer, and how much they change the light sent back
const THICK = 300; // the carbon dioxide of the first air, when there are volcanoes
const [LEAST, MOST] = [1e-3, 1e5]; // what the air can hold, whatever the accidents
const EVERY = 60; // millions of years between two accidents

/** The light of a star like the Sun, in units of the present one (Gough, 1981). */
export const star = time => 1 / (1 + (0.4 * (NOW - time)) / 4600);
const ice = warmth => 1 / (1 + Math.exp((warmth - MELTING) / WIDTH));
/** The heat kept by the carbon dioxide, in watts: more than the logarithm when it is very abundant. */
const kept = carbon => {
  const doublings = Math.log2(carbon);
  return Math.max(BARE, WATTS * doublings + (doublings > 0 ? MORE * doublings ** 2 : 0));
};

/** The heat that remains, in watts for each square metre. */
function excess(warmth, { light, carbon, icy, daisies }) {
  const white = icy ? ice(warmth) : 0;
  const pale = daisies ? PALE * Math.tanh((warmth - WILLING) / 8) : 0;
  const back = CLEAR + (ICY - CLEAR) * white + pale;
  return (SUNLIGHT / 4) * light * (1 - back) + kept(carbon) - LEAK * STEFAN * (warmth + ZERO) ** 4;
}
/** The temperature reached from another one, following the slope: a planet stays in the valley where it is. */
function settle(warmth, state) {
  let at = warmth;
  for (let i = 0; i < 60; i++) {
    const move = excess(at, state) / 9;
    at += Math.max(-6, Math.min(6, move));
    if (Math.abs(move) < 0.01) break;
  }
  return at;
}

/** The work of the rocks: none under the ice, four times as much with the microbes. */
const wear = ({ rocks, icy, moss, carbon, warmth }) =>
  rocks * (icy ? 1 - ice(warmth) : 1) * (moss ? 4 : 1) * carbon ** DIRECT * Math.exp((warmth - 15) / SCALE);
/** The carbon after a step. Where the air is thin the rocks answer faster than a step: the exact decline is used. */
function renewed(carbon, volcanoes, worn) {
  const pace = worn / carbon / RESIDENCE;
  const given = volcanoes / RESIDENCE;
  const left = Math.exp(-pace * STEP);
  return pace ? carbon * left + (given / pace) * (1 - left) : carbon + given * STEP;
}
/** How many times the carbon grows or shrinks in an accident. */
const accident = (size, random) => 2 ** (size * (2 * (random.share() + random.share() + random.share()) - 3));

/** The living that remain: whoever has been killed does not come back. */
const survivors = ({ flowers, moss }, { warmth, carbon }) => ({
  flowers: flowers && warmth > 0 && warmth < 45 && carbon > 0.4,
  moss: moss && warmth < HOT && carbon > 0.05,
});

/**
 * The story of a planet: { volcanoes, rocks, ice, daisies, microbes, accidents, seed } give a list of moments, one every
 * ten millions of years, and for how many millions of years it has been habitable.
 */
export function story({ volcanoes, rocks, ice: icy, daisies, microbes, accidents = 0, seed = 1 }) {
  const random = generator(seed);
  const moments = [];
  let [carbon, warmth, habitable] = [volcanoes ? THICK : 1, 15, 0];
  let life = { flowers: daisies, moss: microbes };
  for (let i = 0; i <= AGE / STEP; i++) {
    const time = i * STEP;
    warmth = settle(warmth, { light: star(time), carbon, icy, daisies: life.flowers });
    life = survivors(life, { warmth, carbon });
    if (i % (10 / STEP) === 0) moments.push({ time, warmth, carbon, white: icy ? ice(warmth) : 0, ...life });
    if (warmth >= COLD && warmth <= HOT) habitable += STEP;
    carbon = renewed(carbon, volcanoes, wear({ rocks, icy, moss: life.moss, carbon, warmth }));
    if (accidents && i % (EVERY / STEP) === 0) carbon *= accident(accidents, random);
    carbon = Math.max(LEAST, Math.min(MOST, carbon));
  }
  return { moments, habitable: Math.min(AGE, habitable) };
}
