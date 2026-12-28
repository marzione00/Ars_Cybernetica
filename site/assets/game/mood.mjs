// The mood of the island: the state of its air and of its sea as a few numbers from 0 to 1, and how each of them changes
// the light, the sky and the water of a theme.
import { rgb } from '../relief/light.mjs';
import { blend, slope } from '../system/noise.mjs';
import { measureOf } from './goals.mjs';
import { warmth } from './rules.mjs';

const HAZE = rgb('#c9753a'); // methane under a star
const GREEN = rgb('#3f7f4a'); // iron in the water
const RUST = rgb('#a85a2c'); // the same iron, after the oxygen
const BLUE = rgb('#4d93c8'); // an air that has oxygen
const GREY = rgb('#8a8580'); // ash
/** The colour that the air gives to everything: under the methane, with the oxygen, under the ash, in the great heat, with a
 *  star that is faint or strong. */
const TINTS = {
  methane: [1.16, 0.95, 0.7],
  blue: [0.95, 1.02, 1.12],
  ash: [0.84, 0.82, 0.82],
  heat: [1.2, 0.98, 0.76],
  faint: [0.92, 0.84, 0.9],
  strong: [1.16, 1.04, 0.84],
};
const lightOf = color => color.reduce((a, b) => a + b) / 3;
/** A colour as bright as another one. */
const asBright = (color, model, more = 1) => {
  const by = (more * lightOf(model)) / lightOf(color);
  return color.map(v => v * by);
};

/** What of a match can be seen in its air and in its water. */
export function moodOf(match) {
  const { law, air, iron, bound = 0, ash, iced } = match;
  const [asked] = measureOf(law, 'air') ?? [];
  const now = warmth(match);
  return {
    methane: law.hazy ? slope(4, law.start.methane, air.methane) : 0,
    green: law.iron ? iron / law.iron : 0,
    rust: law.iron ? slope(0, 6, bound) : 0,
    blue: asked ? slope(asked * 0.35, asked, air.oxygen) : 0,
    frost: Math.max(slope(9, -2, now), iced ? 0.85 : 0),
    heat: slope(27, 41, now),
    ash: ash ? 1 : 0,
    faint: slope(1, 0.4, law.light ?? 1),
    strong: slope(1, 1.5, law.light ?? 1),
  };
}
/** Between two moods. */
export const between = (a, b, t) =>
  Object.fromEntries(Object.keys(b).map(name => [name, a[name] + (b[name] - a[name]) * t]));

/** The sky of a theme, with this mood. */
export function skyWith(sky, mood) {
  const { methane, green, rust, blue, frost, ash, faint, strong } = mood;
  // Less of the star with the ash or in the first ages, more in the last ones.
  const power = (1 - 0.55 * ash) * (1 - 0.5 * faint) * (1 + 0.45 * strong);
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
    sunColor: sky.sunColor.map((v, i) => v * power * (1 - 0.22 * methane * [0, 0.6, 1][i])),
    deep: water(sky.deep, 0.75),
    shallow: water(sky.shallow, 0.85),
    tint: Object.entries(TINTS).reduce(
      (so, [name, color]) => so.map((v, k) => v * (1 + (color[k] - 1) * mood[name])),
      sky.tint,
    ),
    stain: [...asBright(RUST, sky.shallow, 1.3), rust],
    frost,
  };
}
