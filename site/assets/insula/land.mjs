// The shape of a new island: its volcano, its crags, the slopes where plants can grow, the strip of rock between the
// tides. Every column of basalt is a place, and the places are numbered one after the other, without the sea.
import { SHAPES } from '../relief/ground.mjs';
import { slope, smoothChance } from '../system/noise.mjs';

/** The islands that can be asked for: columns from the middle to the coast. */
export const SIZES = { small: 17, large: 29 };
/** Whether there is a place, and it is one where plants grow and animals walk. */
export const ground = ({ kind }, k) => k >= 0 && kind[k] <= CRAG;
const { row: ROW } = SHAPES.hexagon;
export const SEA = -6;
const BORDER = 7; // columns of sea around the coast
/** What a place is: a slope, a crag that only goats can climb, a rock between the tides, the mouth of the volcano. */
const SLOPE = 0;
export const [CRAG, SHORE, MOUTH] = [1, 2, 3];

/** The parts of the island at a point; the unit is its radius. */
function relief(x, z, radius, chance) {
  const rough = chance.smooth((x / radius) * 1.9 + 7, (z / radius) * 1.9 + 7);
  const inside = 1 - Math.hypot(x / radius, (z / radius) * 1.06) + (rough - 0.5) * 0.55;
  const far = Math.hypot(x / radius + 0.3, z / radius + 0.36);
  const cone = Math.max(0, 1 - far / 0.62) ** 1.35;
  const crags = Math.hypot((x / radius + 0.52) * 0.9, (z / radius - 0.3) * 1.15) + (rough - 0.5) * 0.35;
  return { rough, inside, far, cone, crags };
}
function kindOf({ inside, far, crags }) {
  if (far < 0.075) return MOUTH;
  if (inside < 0.085) return SHORE;
  return crags < 0.27 ? CRAG : SLOPE;
}
function heightOf(kind, { rough, inside, far, cone }, uneven, radius) {
  const ground = 0.75 + 1.5 * slope(0.08, 0.4, inside) + (rough - 0.5) * 1.6 + 0.36 * radius * cone;
  if (kind === SHORE) return 0.12 + 5.5 * inside + uneven * 0.35;
  if (kind === MOUTH) return ground - (0.075 - far) * radius * 0.9;
  if (kind === CRAG) return ground + 1.6 + 2.6 * uneven * uneven * slope(0.09, 0.2, inside);
  return ground + uneven * 0.3;
}
/** The numbers of the columns around one, in the order of the sides; the odd rows are moved to the right. */
const around = (a, b) => {
  const odd = b & 1;
  return [
    [a + 1, b],
    [a + odd, b + 1],
    [a + odd - 1, b + 1],
    [a - 1, b],
    [a + odd - 1, b - 1],
    [a + odd, b - 1],
  ];
};

/** For every place, how many steps away the nearest crag is. */
function climbs(list, near) {
  const steps = new Uint8Array(list.length).fill(255);
  const queue = list.flatMap((one, k) => (one.kind === CRAG ? [k] : []));
  for (const k of queue) steps[k] = 0;
  for (let i = 0; i < queue.length; i++)
    for (let side = 0; side < 6; side++) {
      const there = near[queue[i] * 6 + side];
      if (there < 0 || steps[there] !== 255 || list[there].kind > CRAG) continue;
      steps[there] = steps[queue[i]] + 1;
      queue.push(there);
    }
  return steps;
}

/**
 * An island. wide, high: the sheet of columns; column: for each place its column; place: for each column its place, or −1
 * in the sea; near: six places for each one, −1 where there is none; kind, height, uneven; x, z: where a place is; slopes,
 * shore, crags: the lists of the places of a kind; coast: the slopes that are near the sea; climb: the steps to the crags.
 */
export function land(size, seed) {
  const radius = SIZES[size];
  const chance = smoothChance(seed);
  const wide = 2 * (radius + BORDER);
  const high = 2 * Math.round((radius + BORDER) / ROW);
  const place = new Int32Array(wide * high).fill(-1);
  const list = [];
  for (let i = 0; i < place.length; i++) {
    const [a, b] = [i % wide, Math.floor(i / wide)];
    const [x, z] = [a + 0.5 * (b & 1) - wide / 2, (b - high / 2) * ROW];
    const parts = relief(x, z, radius, chance);
    const outside = Math.max(Math.abs(x), Math.abs(z) + 1) > radius + BORDER - 2;
    if (parts.inside < 0 || outside) continue;
    const [kind, uneven] = [kindOf(parts), chance.at(a, b)];
    place[i] = list.length;
    list.push({ column: i, kind, uneven, x, z, height: heightOf(kind, parts, uneven, radius), ...parts });
  }
  const near = new Int32Array(list.length * 6).fill(-1);
  list.forEach(({ column }, k) =>
    around(column % wide, Math.floor(column / wide)).forEach(([a, b], side) => {
      if (a >= 0 && b >= 0 && a < wide && b < high) near[k * 6 + side] = place[b * wide + a];
    }),
  );
  const of = kind => list.flatMap((one, k) => (one.kind === kind ? [k] : []));
  const grown = list.flatMap(({ kind }, k) => (kind === SLOPE || kind === CRAG ? [k] : []));
  return {
    ...{ size, seed, wide, high, radius, list, place, near, grown },
    ...{ shore: of(SHORE), crags: of(CRAG), mouth: of(MOUTH) },
    kind: Uint8Array.from(list, one => one.kind),
    climb: climbs(list, near),
    coast: grown.filter(k => list[k].inside < 0.3 && list[k].kind === SLOPE),
  };
}
