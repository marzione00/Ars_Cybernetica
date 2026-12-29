// What stands on the island and what walks on it, as bodies for relief/bodies.mjs. The lists are made from the state of the
// world; who moves is drawn between the place of the season before and the present one.
import { rgb } from '../relief/light.mjs';
import { blend, smoothChance } from '../system/noise.mjs';
import { SCALES } from './pests.mjs';
import { STEPS } from './plants.mjs';
import { BROOM, FERN, GRASS, OAK } from './species.mjs';

const chance = smoothChance(11);
const C = Object.fromEntries(
  Object.entries({
    ...{
      oak: '#2c5a38',
      cool: '#3a6b52',
      warm: '#66803c',
      young: '#5d8f4a',
      bark: '#4a3626',
      broom: '#55823c',
      flower: '#f0c93a',
      fern: '#58a048',
    },
    ...{
      grass: '#86a653',
      straw: '#b7ac5e',
      parched: '#d0b066',
      sick: '#a88a60',
      goat: '#e6ddcb',
      brown: '#9a7a58',
    },
    ...{
      horn: '#4b4038',
      dog: '#5d4a3c',
      gull: '#f3f5f2',
      star: '#e2703a',
      flame: '#ff9a2e',
      ember: '#ff6a2a',
    },
  }).map(([name, color]) => [name, rgb(color)]),
);
const point = ({ list }, k, dx = 0, dz = 0) => [list[k].x + dx, list[k].height - 0.05, list[k].z + dz];

/** The bodies of one plant. */
const GROWN = {
  [OAK](world, k, at, lot) {
    const size = 0.35 + 1.15 * world.mass[k] ** 0.8 * (0.85 + 0.3 * lot);
    const sick = world.pest[k] === SCALES ? 0.55 : 0;
    const own = blend(blend(C.oak, C.cool, chance.at(k, 12)), C.warm, 0.75 * chance.at(k, 13) ** 2);
    const color = blend(blend(C.young, own, world.mass[k]), C.sick, sick);
    const turn = lot * 6.28;
    return [
      { shape: 'crown', at, size, turn, color, beat: 0.1 + lot * 0.8 },
      { shape: 'trunk', at, size, turn, color: C.bark },
    ];
  },
  [BROOM](world, k, at, lot) {
    const size = 0.4 + 0.75 * world.mass[k];
    const color = blend(C.broom, C.sick, world.pest[k] === SCALES ? 0.55 : 0);
    const bush = { shape: 'bush', at, size, turn: lot * 6.28, color, beat: 0.1 + lot * 0.8 };
    // It flowers in spring.
    if (world.season !== 1 && world.season !== 2) return [bush];
    const flowers = [0, 1, 2].map(i => {
      const a = lot * 6.28 + i * 2.1;
      const by = [Math.cos(a) * 0.3, 0.42 + 0.1 * Math.sin(i * 5 + lot * 9), Math.sin(a) * 0.3];
      return {
        shape: 'bead',
        at: at.map((v, j) => v + by[j] * size),
        size: 0.13 * size,
        color: C.flower,
        own: 0.08,
      };
    });
    return [bush, ...flowers];
  },
  [FERN]: (world, k, at, lot) => [
    {
      shape: 'fern',
      at,
      size: 0.35 + 0.65 * world.mass[k],
      turn: lot * 6.28,
      color: C.fern,
      beat: 0.1 + lot * 0.8,
    },
  ],
  [GRASS](world, k, at, lot) {
    const high = world.mass[k];
    if (high < 0.2) return [];
    const dry = world.season === 2 ? Math.max(0, Math.min(1, (2.7 - world.rain) / 1.4)) : 0;
    const color = blend(blend(C.grass, C.straw, 0.8 * chance.at(k, 14) ** 2), C.parched, dry);
    return [{ shape: 'tuft', at, size: 0.25 + 0.75 * high, turn: lot * 6.28, color, beat: 0.1 + lot * 0.8 }];
  },
};
export function plants(world) {
  const { land, plant, mass, fire, lava } = world;
  const bodies = [];
  for (const k of land.grown) {
    const draw = GROWN[plant[k]];
    if (!draw || lava[k] || fire[k] === STEPS || mass[k] < 0.05) continue;
    const [lot, other] = [chance.at(k, 1), chance.at(k, 2)];
    const at = point(land, k, (lot - 0.5) * 0.35, (other - 0.5) * 0.35);
    bodies.push(...draw(world, k, at, lot));
  }
  return bodies;
}
const FLOCK = 26; // gulls in the air, at most
const between = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const heading = ([x, , z], [u, , w]) => Math.atan2(-(w - z), u - x);

/** The gulls that circle over their nests. */
const aloft = (world, seconds) =>
  [...world.nests].slice(0, FLOCK * 4).flatMap((k, i) => {
    if (i % 4) return [];
    const [lot, far] = [chance.at(i, 5), 2.5 + 4 * chance.at(i, 6)];
    const turn = seconds * (0.35 + 0.25 * lot) + lot * 40;
    const [x, y, z] = point(world.land, k);
    const at = [
      x + Math.cos(turn) * far,
      y + 4 + 3 * lot + 0.5 * Math.sin(turn * 1.7),
      z + Math.sin(turn) * far,
    ];
    return [
      {
        shape: 'flying',
        at,
        size: 1.15,
        turn: Math.PI / 2 - turn - Math.PI,
        tilt: 0.12,
        color: C.gull,
        own: 0.05,
      },
    ];
  });
/** The flames of a fire that has just passed. */
const flames = ({ land, fire }, seconds) =>
  land.grown.flatMap(k => {
    if (fire[k] !== STEPS) return [];
    const lot = chance.at(k, 9);
    const size = 0.75 + 0.5 * lot + 0.2 * Math.sin(seconds * 9 + lot * 30);
    return [{ shape: 'flame', at: point(land, k), size, turn: lot * 6, color: C.flame, own: 0.55 }];
  });
/** Who moves on the island. from: where every goat and every dog was; t: from 0 to 1, how much of the season has passed. */
export function beasts(world, from, t, seconds) {
  const { land, goats, dogs, stars, nests } = world;
  const place = one => {
    const now = point(land, one.k, 0.3 * chance.at(one.k, 3), 0.3 * chance.at(one.k, 4));
    const before = from.has(one) ? point(land, from.get(one)) : now;
    const jump =
      t < 1
        ? 0.25 * Math.abs(Math.sin(t * 9)) * Math.min(1, Math.hypot(now[0] - before[0], now[2] - before[2]))
        : 0;
    const at = between(before, now, t);
    const still = before[0] === now[0] && before[2] === now[2];
    return {
      at: [at[0], at[1] + jump, at[2]],
      turn: still ? chance.at(one.k, 7) * 6.28 : heading(before, now),
    };
  };
  return [
    ...goats.flatMap((goat, i) => {
      const { at, turn } = place(goat);
      const size = (goat.age < 1 ? 0.75 : 1.05) * 1.1;
      const color = i % 5 ? C.goat : C.brown;
      return [
        { shape: 'goat', at, size, turn, color },
        { shape: 'horns', at, size, turn, color: C.horn },
      ];
    }),
    ...dogs.map(dog => ({ shape: 'dog', ...place(dog), size: 1.35, color: C.dog })),
    ...[...nests].map(k => ({
      ...{ shape: 'gull', at: point(land, k, 0.2, -0.1), size: 0.95 },
      ...{ turn: chance.at(k, 8) * 6.28, color: C.gull },
    })),
    ...aloft(world, seconds),
    ...stars.map(({ k }) => ({
      ...{
        shape: 'star',
        at: point(land, k),
        size: 0.72,
        turn: chance.at(k, 8) * 6.28,
        color: C.star,
        own: 0.06,
      },
    })),
    ...flames(world, seconds),
  ];
}
/** What the volcano throws out when a flow begins; t: from 0 to 1. */
export const thrown = ({ land }, t) =>
  Array.from({ length: 60 }, (_, i) => {
    const [a, lot] = [i * 2.4, chance.at(i, 21)];
    const s = Math.max(0, t * 1.3 - 0.3 * chance.at(i, 22));
    const [x, y, z] = point(land, land.mouth[0]);
    const far = (0.3 + 0.7 * lot) * 13 * s;
    const at = [x + Math.cos(a) * far, y + (17 + 9 * lot) * s - 28 * s * s, z + Math.sin(a) * far];
    return { shape: 'bead', at, size: 0.36 * Math.min(1, 4 * s * (1 - s) + 0.1), color: C.ember, own: 0.7 };
  });
