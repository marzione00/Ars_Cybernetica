// The mood of the island: the state of its air and of its sea as a few numbers from 0 to 1, and how each of them changes
// the light, the sky and the water of a theme.
import { rgb } from '../relief/light.mjs';
import { blend, slope } from '../system/noise.mjs';
import { warmth } from './rules.mjs';

const HAZE = rgb('#c9753a'); // methane under a star
const GREEN = rgb('#3f7f4a'); // iron in the water
const RUST = rgb('#a85a2c'); // the same iron, after the oxygen
const BLUE = rgb('#4d93c8'); // an air that has oxygen
const GREY = rgb('#8a8580'); // ash
/** The colour that the air gives to everything: under the methane, with the oxygen, under the ash. */
const [HAZY, CLEAR, DUSTY] = [
  [1.16, 0.95, 0.7],
  [0.95, 1.02, 1.12],
  [0.84, 0.82, 0.82],
];
const lightOf = color => color.reduce((a, b) => a + b) / 3;
/** A colour as bright as another one. */
const asBright = (color, model, more = 1) => {
  const by = (more * lightOf(model)) / lightOf(color);
  return color.map(v => v * by);
};

/** What of a match can be seen in its air and in its water. */
export function moodOf(match) {
  const { law, air, iron, bound = 0, ash } = match;
  const told = Boolean(law.iron);
  return {
    methane: told ? slope(4, law.start.methane, air.methane) : 0,
    green: told ? iron / law.iron : 0,
    rust: told ? slope(0, 6, bound) : 0,
    blue: told ? slope(law.breathable * 0.35, law.breathable, air.oxygen) : 0,
    frost: slope(9, -2, warmth(match)),
    ash: ash ? 1 : 0,
  };
}
/** Between two moods. */
export const between = (a, b, t) =>
  Object.fromEntries(Object.keys(b).map(name => [name, a[name] + (b[name] - a[name]) * t]));

/** The sky of a theme, with this mood. */
export function skyWith(sky, { methane, green, rust, blue, frost, ash }) {
  const tinted = (color, more, share) =>
    blend(
      blend(
        blend(color, asBright(BLUE, color, 1.25 * more), 0.6 * blue * share),
        asBright(HAZE, color, 1.9 * more),
        0.8 * methane * share,
      ),
      asBright(GREY, color, 0.55 * more),
      0.7 * ash,
    );
  const water = (color, share) =>
    blend(blend(color, asBright(BLUE, color, 1.2), 0.5 * blue), asBright(GREEN, color, 1.5), share * green);
  return {
    ...sky,
    haze: tinted(sky.haze, 1, 1),
    top: tinted(sky.top, 1, 0.75),
    skyColor: tinted(sky.skyColor, 0.8, 0.45),
    sunColor: sky.sunColor.map((v, i) => v * (1 - 0.55 * ash) * (1 - 0.22 * methane * [0, 0.6, 1][i])),
    deep: water(sky.deep, 0.75),
    shallow: water(sky.shallow, 0.85),
    tint: [HAZY, CLEAR, DUSTY].reduce(
      (so, color, i) => so.map((v, k) => v * (1 + (color[k] - 1) * [methane, blue, ash][i])),
      sky.tint,
    ),
    stain: [...asBright(RUST, sky.shallow, 1.3), rust],
    frost,
  };
}
