// The colours of the island: for each place what grows there and how much of it, the soil under it, the fire, the lava, who
// lives on the rock between the tides. The relief and the flat drawing use the same ones.
import { rgb } from '../relief/light.mjs';
import { blend, slope } from '../system/noise.mjs';
import { CRAG, MOUTH, SHORE } from './land.mjs';
import { SCALES } from './pests.mjs';
import { STEPS } from './plants.mjs';
import { MUSSEL } from './shore.mjs';
import { BROOM, FERN, GRASS, LICHEN, OAK } from './species.mjs';

const tones = Object.fromEntries(
  Object.entries({
    ...{
      basalt: '#333d3b',
      worn: '#5a6765',
      soil: '#5b4734',
      dark: '#3a2c20',
      wet: '#26332f',
      ash: '#1c1916',
    },
    ...{ parched: '#b59a55', sick: '#9c7b52', mussel: '#1d2740' },
  }).map(([name, color]) => [name, rgb(color)]),
);
const GREENS = {
  [LICHEN]: ['#8a9468', '#a9a878'],
  [FERN]: ['#46793f', '#5b9350'],
  [GRASS]: ['#5f7f45', '#8a9a55'],
  [BROOM]: ['#4e7a3c', '#6b8a3a'],
  [OAK]: ['#2a4a30', '#3a5a3a'],
};
const PLANTED = Object.fromEntries(Object.entries(GREENS).map(([kind, pair]) => [kind, pair.map(rgb)]));
/** The algae and the small animals of the rock, one tone for each. */
const ROCK = [
  ...['#b9566b', '#4f9d5a', '#c98f3c', '#6f4fa0', '#d9cfae', '#2f8d86'],
  ...['#a53f3a', '#8fae3e', '#c77fb2', '#5a7fc0', '#7a5a3a'],
].map(rgb);
const LAVA = [1, 0.27, 0.04];
const FLAME = [1, 0.42, 0.08];

function shore(kind, { uneven, inside }) {
  if (!kind) return blend(tones.wet, tones.basalt, uneven * 0.7 + 3 * inside);
  if (kind === MUSSEL) return blend(tones.mussel, tones.wet, uneven * 0.35);
  return blend(ROCK[kind - 2], tones.wet, 0.12 + 0.3 * uneven);
}
function slopes(world, k, { uneven, rough }) {
  const { plant, mass, soil, rain, season, pest } = world;
  const stone = blend(tones.basalt, tones.worn, uneven * 0.8);
  const ground = blend(stone, blend(tones.soil, tones.dark, rough), slope(0.02, 0.35, soil[k]));
  const kind = plant[k];
  if (!kind) return ground;
  // Grass turns yellow in the summer of a dry year.
  const dry = kind === GRASS && season === 2 ? slope(2.7, 1.2, rain) * 0.75 : 0;
  const green = blend(blend(...PLANTED[kind], uneven), tones.parched, dry);
  const seen = blend(ground, green, Math.min(1, mass[k] * (kind === LICHEN ? 0.8 : 1.5)));
  return pest[k] === SCALES ? blend(seen, tones.sick, 0.6) : seen;
}
/** The colour of a place, and how much light it has of its own. */
export function paintOf(world, k) {
  const { land, fire, lava, rock } = world;
  const one = land.list[k];
  if (one.kind === MOUTH) return [LAVA, 0.85];
  if (one.kind === SHORE) return [shore(rock[k], one), 0];
  if (lava[k]) {
    const hot = lava[k] / (3 * STEPS);
    return [blend(tones.basalt, LAVA, 0.25 + 0.75 * hot), 0.7 * hot];
  }
  if (fire[k] === STEPS) return [FLAME, 0.5];
  const color = slopes(world, k, one);
  if (fire[k]) return [blend(color, tones.ash, 0.75 * (fire[k] / STEPS)), 0];
  return [one.kind === CRAG ? blend(color, tones.worn, 0.35) : color, 0];
}
/** The sheet of colours that the stage asks for, and the light that the hot places throw around them. */
export function paint(world, paints, glow) {
  const { list } = world.land;
  for (let k = 0; k < list.length; k++) {
    const [color, own] = paintOf(world, k);
    const at = list[k].column * 4;
    for (let i = 0; i < 3; i++) {
      paints[at + i] = Math.sqrt(color[i]) * 255;
      glow[at + i] = Math.min(255, color[i] * own * 700);
    }
    paints[at + 3] = own * 255;
  }
}
