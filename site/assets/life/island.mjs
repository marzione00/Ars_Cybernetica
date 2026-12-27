// The shore of Themis on which the game of life is played: the pavement, whose places can live, and the Typhon behind it.
// The same shape is made small, with some thousands of places, or as wide as a landscape.
import { rgb } from '../relief/light.mjs';
import { SHAPES } from '../relief/ground.mjs';
import { blend, slope, smoothChance } from '../system/noise.mjs';

/** How many times larger than the smallest is each island, along a side. */
const SIZES = { small: 1, medium: 2.6, large: 6.3 };
const [WIDE, DEEP] = [150, 149]; // of the smallest island, in places and in the same unit
const SEA = -6;
const TYPHON = { x: -16, z: -47, high: 25, wide: 34 };
const [BASALT, WORN, MOSS, BURNT, WET] = ['#343f3e', '#586866', '#44653f', '#54362e', '#22302e'].map(rgb);
const [LAVA, FLOW] = [
  [1, 0.3, 0.05],
  [1, 0.22, 0.03],
];
const chance = smoothChance(7);

/** The ground at a point, on the smallest island: how far inside the pavement, how high the cone, how far the crater. */
function relief(x, z) {
  const rough = chance.smooth(x * 0.045 + 40, z * 0.045 + 40);
  const inside = 1 - Math.hypot((x - 4) / 60, (z - 16) / 45) + (rough - 0.5) * 0.75;
  const far = Math.hypot(x - TYPHON.x, (z - TYPHON.z) * 1.05) / TYPHON.wide + (rough - 0.5) * 0.3;
  const crater = Math.hypot(x - TYPHON.x, z - TYPHON.z);
  const cone = far < 1.25 ? TYPHON.high * Math.max(0, 1 - far) ** 1.55 : 0;
  return { rough, inside, far, crater, cone };
}
function heightOf({ rough, inside, far, crater, cone }, uneven, grown) {
  const table = SEA + 8.4 * slope(-0.26, 0.17, inside);
  const base = SEA + 7.2 * slope(1.42, 0.98, far);
  const top = crater < 4.6 ? (crater - 4.6) * 1.5 : 0;
  const steps = inside > 0.2 && cone < 0.6 ? 0.16 : 0.9;
  const height = Math.max(table, base) + (cone + top) * grown + (uneven - 0.5) * steps + (rough - 0.5) * 1.1;
  return height < -4.6 ? SEA : height;
}
/** The colour of a place, and how much light it has of its own. */
function paintOf({ crater, cone }, { x, z, height, uneven, open }, thin) {
  const stream = Math.abs(Math.atan2(x - TYPHON.x + Math.sin(z * 0.35) * 1.4, z - TYPHON.z) - 0.42) * crater;
  if (crater < 3.4) return [...LAVA, 0.9];
  if (stream < 0.75 * thin && crater < 24) return [...FLOW, 0.55 * slope(26, 6, crater) + 0.1];
  const meadow = slope(0.5, 0.72, chance.smooth(x * 0.09, z * 0.09 + 90)) * slope(0.3, 1.6, height);
  const moss = meadow * slope(13, 5, cone) * (open ? 0.2 : 0.8);
  const stone = blend(blend(BASALT, WORN, uneven * 0.6), MOSS, moss);
  return [...blend(blend(stone, BURNT, slope(5, 17, cone) * 0.75), WET, slope(0.9, 0.1, height)), 0];
}
/** An island: what the stage must lay (see there), and open, 1 for each place that can live. */
export function island(lattice, size) {
  const by = SIZES[size];
  const { shift, row } = SHAPES[lattice];
  const [wide, high] = [Math.round(WIDE * by), Math.round((DEEP * by) / row / 2) * 2];
  const [grown, thin] = [by ** 0.8, by ** -0.35];
  const open = new Uint8Array(wide * high);
  const heights = new Float32Array(wide * high * 4);
  const paints = new Uint8Array(wide * high * 4);
  for (let i = 0; i < open.length; i++) {
    const [a, b] = [i % wide, Math.floor(i / wide)];
    const [x, z] = [(a + shift * (b & 1) - wide / 2) / by, ((b - high / 2) * row) / by];
    const uneven = chance.at(a, b);
    const place = relief(x, z);
    const height = heightOf(place, uneven, grown);
    open[i] = Number(place.inside > 0.17 && place.cone < 0.5 && height > 0.9);
    heights.set([height, slope(1, 0.15, height), uneven, 0], i * 4);
    if (height === SEA) continue;
    const [red, green, blue, own] = paintOf(place, { x, z, height, uneven, open: open[i] }, thin);
    paints.set([Math.sqrt(red) * 255, Math.sqrt(green) * 255, Math.sqrt(blue) * 255, own * 255], i * 4);
  }
  const smoke = {
    mouth: [TYPHON.x * by, (TYPHON.high - 5) * grown, TYPHON.z * by],
    wind: [30, 7, -16].map(v => v * grown),
    column: [30 * grown, 5.2 * grown],
  };
  return { lattice, wide, high, heights, paints, smoke, open, by };
}
