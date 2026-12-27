// What stands on the island and passes in its air, as bodies for relief/bodies.mjs: the colonies, the reeds of the meadows,
// the seeds on their way, what the species give off when the island breathes, a virus. Every list is made from the state of
// the match and from the time, and nothing is remembered from a picture to the next.
import { rgb } from '../relief/light.mjs';
import { smoothChance } from '../system/noise.mjs';
import { COLORS, colony, swarm } from './creatures.mjs';
import { MIDDLES, columnAt } from './land.mjs';
import { LANDS, SPECIES } from './rules.mjs';

/** Milliseconds: a birth, the way of a seed, the breath of the island. */
export const [GROWTH, FLIGHT, BREATH] = [620, 520, 1700];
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
/** posts: for each territory who stands on its posts, as settlers.mjs keeps them. */
export const colonies = (island, posts, now) =>
  posts.flatMap((list, place) =>
    list.flatMap((one, post) => {
      if (!one) return [];
      const age = one.dead === null ? (now - one.born) / GROWTH : 1 - (now - one.dead) / GROWTH;
      const grown = eased(Math.min(1, Math.max(0, age)));
      if (!grown) return [];
      const { name } = SPECIES[one.species];
      return colony(name, spot(island, place, post), grown, k => chance.at(place * 7 + post, k));
    }),
  );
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
