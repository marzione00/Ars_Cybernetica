// What stands on the island and passes in its air, as bodies for relief/bodies.mjs: the colonies, the reeds of the meadows,
// the seeds on their way, what the species give off when the island breathes, a virus. Every list is made from the state of
// the match and from the time, and nothing is remembered from a picture to the next.
import { rgb } from '../relief/light.mjs';
import { smoothChance } from '../system/noise.mjs';
import { COLORS, colony, swarm } from './creatures.mjs';
import { MIDDLES, columnAt } from './land.mjs';
import { LANDS, SPECIES } from './rules.mjs';

/** Milliseconds: a birth, the way of a seed, the breath of the island, the sign that a species has done something, what the
 *  volcano and the sky do. */
export const [GROWTH, FLIGHT, BREATH, GESTURE, SIGN] = [620, 520, 1700, 1300, 2300];
const REEDS = 40; // in a meadow
const [GREEN, DRY] = [rgb('#3f6f3a'), rgb('#9ac06a')];
/** What a species leaves in the air, as a colour. */
const GIVEN = {
  carbon: '#b9a58c',
  oxygen: '#8fe9ff',
  methane: '#f2b648',
  salts: '#c7a6ff',
  clouds: '#f5faf6',
};
const EMBER = rgb('#ff6a2a');
const ASHEN = rgb('#8a8580');
const IRON = rgb('#c8541f');
const chance = smoothChance(4);
const eased = t => t * t * (3 - 2 * t);

function onGround({ heights }, x, z) {
  const height = heights[(columnAt(x, z) ?? 0) * 4];
  return [x, Math.max(-0.1, height - 0.1), z];
}
/** The point of the ground where a colony stands: a territory has six posts around its middle. */
function spot(island, place, post) {
  const [x, z] = MIDDLES[place];
  const a = (post / 6) * Math.PI * 2 + chance.at(place, 3) * 6.28;
  const far = 2.5 + 0.8 * chance.at(place, post + 10);
  return onGround(island, x + Math.cos(a) * far, z + Math.sin(a) * far);
}
/** Who stands on the posts of a species: a point for each colony. */
const standing = (island, posts, species) =>
  posts.flatMap((list, place) =>
    list.flatMap((one, post) =>
      one?.species === species && one.dead === null ? [spot(island, place, post)] : [],
    ),
  );
/** posts: for each territory who stands on its posts, as settlers.mjs keeps them; bright: how much brighter a species is
 *  for a moment, by its number. */
export const colonies = (island, posts, now, bright = {}) =>
  posts.flatMap((list, place) =>
    list.flatMap((one, post) => {
      if (!one) return [];
      const age = one.dead === null ? (now - one.born) / GROWTH : 1 - (now - one.dead) / GROWTH;
      const grown = eased(Math.min(1, Math.max(0, age)));
      if (!grown) return [];
      const { name } = SPECIES[one.species];
      const more = bright[one.species] ?? 0;
      return colony(name, spot(island, place, post), grown * (1 + 0.12 * more), k =>
        chance.at(place * 7 + post, k),
      ).map(body => ({ ...body, own: body.own + 0.3 * more }));
    }),
  );
/** Beads that turn around the colonies of a species while they rise: it has changed something of itself. */
export const changed = (island, posts, species, t) =>
  standing(island, posts, species).flatMap(([x, y, z], i) =>
    Array.from({ length: 5 }, (_, k) => {
      const [a, up] = [k * 1.257 + t * 7 + i, Math.max(0, t * 1.3 - k * 0.06)];
      const far = 1.5 * (1 - 0.45 * t);
      return {
        ...{ shape: 'bead', at: [x + Math.cos(a) * far, y + 0.3 + 3.2 * up, z + Math.sin(a) * far] },
        ...{ size: 0.3 * Math.sin(Math.PI * Math.min(1, t)), color: COLORS[SPECIES[species].name], own: 0.4 },
      };
    }),
  );
/** Two species that merge: beads go from the colonies of each to the nearest of the other. */
export function merging(island, posts, [a, b], t) {
  const ends = [a, b].map(species => standing(island, posts, species));
  return ends.flatMap((mine, which) =>
    mine.map(([x, y, z], i) => {
      const other = ends[1 - which].reduce(
        (near, one) =>
          Math.hypot(one[0] - x, one[2] - z) < Math.hypot(near[0] - x, near[2] - z) ? one : near,
        ends[1 - which][0] ?? [x, y, z],
      );
      const way = eased(Math.min(1, t * 1.15));
      const at = [x + (other[0] - x) * way, y + 1.2 + 5 * way * (1 - way), z + (other[2] - z) * way];
      const color = COLORS[SPECIES[[a, b][which]].name];
      return { shape: 'bead', at, size: 0.3 + 0.08 * Math.sin(i), color, own: 0.45 };
    }),
  );
}
const jumping = (many, from, { wide, high, color, size, own }, t) =>
  Array.from({ length: many }, (_, k) => {
    const [a, lot] = [k * 2.4, chance.at(k, 81)];
    const s = Math.max(0, t * 1.3 - 0.3 * chance.at(k, 82));
    const far = (0.3 + 0.7 * lot) * wide * s;
    const [x, y, z] = from;
    const at = [x + Math.cos(a) * far, y + (15 + 8 * lot) * high * s - 26 * s * s, z + Math.sin(a) * far];
    return { shape: 'bead', at, size: size * Math.min(1, 4 * s * (1 - s) + 0.1), color, own };
  });
const BURNING = { wide: 12, high: 1, color: EMBER, size: 0.3, own: 0.6 };
/** The iron that rises around the island. */
const rising = t =>
  Array.from({ length: 70 }, (_, k) => {
    const [a, lot] = [k * 2.4, chance.at(k, 91)];
    const far = 41 + 9 * lot;
    const up = Math.max(0, t * 1.4 - 0.4 * chance.at(k, 92));
    const at = [Math.cos(a) * far, 3.4 * up - 0.4, Math.sin(a) * far];
    return { shape: 'bead', at, size: 0.75 * Math.sin(Math.PI * Math.min(1, up)), color: IRON, own: 0.12 };
  });
/** A ring of embers that runs along the ground from a point, and dies out. */
const wave = ([x, , z], far, t) =>
  t >= 1
    ? []
    : Array.from({ length: 72 }, (_, k) => {
        const [a, r] = [(k / 72) * Math.PI * 2, far * Math.sqrt(t)];
        const at = [x + Math.cos(a) * r, 1.5 + 1.2 * chance.at(k, 71), z + Math.sin(a) * r];
        return { shape: 'bead', at, size: 0.75 * (1 - t), color: EMBER, own: 0.8 * (1 - t) };
      });
const CRATER = [0, 9, 0];
/** What is seen when each sign comes: what the Typhon throws out, the iron, the lava on a territory, the asteroid. */
const SEEN = {
  gas: t => jumping(46, CRATER, BURNING, t),
  ash: t => jumping(46, CRATER, { ...BURNING, color: ASHEN, size: 0.55, own: 0.04 }, t),
  upwelling: rising,
  lava: (t, at) => [
    ...jumping(46, CRATER, BURNING, t),
    ...jumping(40, at, { ...BURNING, wide: 6, high: 0.7 }, t),
  ],
  impact(t, [x, y, z]) {
    if (t < FALLS) {
      const left = 1 - t / FALLS;
      const at = [x + 40 * left, y + 60 * left, z - 34 * left];
      const tail = Array.from({ length: 9 }, (_, k) => ({
        ...{ shape: 'bead', at: [at[0] + 1.8 * k, at[1] + 2.7 * k, at[2] - 1.5 * k] },
        ...{ size: 1.7 - 0.17 * k, color: EMBER, own: 0.8 - 0.08 * k },
      }));
      return [{ shape: 'bead', at, size: 2.3, color: EMBER, own: 1 }, ...tail];
    }
    const after = (t - FALLS) / (1 - FALLS);
    const sparks = { wide: 20, high: 1.3, color: EMBER, size: 0.85, own: 0.7 };
    return [...jumping(110, [x, y, z], sparks, after), ...wave([x, y, z], 26, after * 1.6)];
  },
};
const FALLS = 0.28; // of the time of a sign, the part in which the asteroid falls
/** How much the island trembles, from 0 to 1. */
export const tremor = (sign, t) =>
  sign === 'impact' ? (t < FALLS ? 0 : (1 - t) ** 3 * 1.6) : sign === 'lava' ? 0.35 * (1 - t) ** 2 : 0;
/** sign: what has happened; t: how much of its time has passed; place: the territory that it has taken, if there is one. */
export const thrown = (sign, t, place) =>
  SEEN[sign]?.(
    t,
    place === null || place === undefined ? CRATER : [MIDDLES[place][0], 1, MIDDLES[place][1]],
  ) ?? [];
export const reeds = (island, grounds) =>
  LANDS.filter(place => grounds[place] === 'meadow').flatMap(place => {
    const [x, z] = MIDDLES[place];
    return Array.from({ length: REEDS }, (_, k) => {
      const [a, far] = [chance.at(place, k + 200) * 6.283, 4.6 * Math.sqrt(chance.at(place, k + 300))];
      const lot = chance.at(place, k);
      return {
        shape: 'reed',
        at: onGround(island, x + Math.cos(a) * far, z + Math.sin(a) * far),
        size: 0.5 + 0.6 * lot,
        turn: a * 3,
        beat: 0.3 + lot * 0.6,
        color: GREEN.map((v, i) => v + (DRY[i] - v) * lot),
      };
    });
  });
/** The seeds on their way: a bead that jumps from a territory to another. flights: { species, from, to, at }. */
export const seeds = (flights, now) =>
  flights.flatMap(({ from, to, species, at }) => {
    const t = (now - at) / FLIGHT;
    if (t < 0 || t >= 1) return [];
    const [[a, b], [c, d]] = [MIDDLES[from], MIDDLES[to]];
    const point = [a + (c - a) * t, 2 + 9 * t * (1 - t) * 2, b + (d - b) * t];
    return [{ shape: 'bead', at: point, size: 0.42, color: COLORS[SPECIES[species].name], own: 0.35 }];
  });
/** What rises from the colonies while the island breathes. living: for each territory the species that stands on each
 *  post, or null; t: how much of the breath has passed, from 0 to 1. */
export const exhaled = (island, living, t) =>
  living.flatMap((list, place) =>
    list.flatMap((species, post) => {
      if (species === null) return [];
      const late = Math.max(0, t * 1.35 - 0.35 * chance.at(place, post + 30));
      if (late <= 0 || late >= 1) return [];
      const [x, y, z] = spot(island, place, post);
      const color = rgb(GIVEN[SPECIES[species].gives]);
      const size = 0.48 * Math.sin(late * Math.PI);
      return [{ shape: 'bead', at: [x, y + 1.6 + 9 * late, z], size, color, own: 0.3 }];
    }),
  );
/** sick: where the last epidemic was, or null. */
export const epidemic = (island, sick) => (sick ? swarm(onGround(island, ...MIDDLES[sick.place]), 0) : []);
