// The island of the game in relief: thirty-seven territories of about a hundred columns each, with the Typhon in the
// middle. Between a territory and the next runs a path, and the light of the path tells what matters of the place.
import { rgb } from '../relief/light.mjs';
import { SHAPES } from '../relief/ground.mjs';
import { blend, slope, smoothChance } from '../system/noise.mjs';
import { PLACES, VOLCANO } from './rules.mjs';

const [WIDE, HIGH] = [104, 116]; // columns, rows
const ROW = SHAPES.hexagon.row;
const ACROSS = 11.2; // columns between the middles of two territories
const PATH = 0.55; // columns: half of it, since a path belongs to two territories
const SEA = -6;
const RAISED = 0.75; // how much a chosen territory rises
const chance = smoothChance(21);
const tones = Object.fromEntries(
  Object.entries({
    ...{ basalt: '#3a4543', light: '#66736f', wet: '#1b4543', sand: '#5b6353', burnt: '#54352c' },
    ...{ moss: '#335a44', grass: '#5d8a5c', mud: '#5a4434', dark: '#3b2d23' },
  }).map(([name, color]) => [name, rgb(color)]),
);
const LAVA = [1, 0.27, 0.04];
const MOUTH = [0, 9.5, 0];
/** The smoke of the Typhon; ash: from 0 to 1, how much more of it there is. */
export const smoke = ash => ({ mouth: MOUTH, wind: [16, 5, -10], column: [20 + 9 * ash, 2.7 + 2.4 * ash] });

/** The middle of each territory. */
export const MIDDLES = PLACES.map(([q, r]) => [ACROSS * ROW * q, ACROSS * (r + q / 2)]);
const SIDES = [
  [0, 1],
  [ROW, 0.5],
  [ROW, -0.5],
]; // the ways from the middle of a territory to its sides
/** What never changes of a column: where it is, its territory, how far the middle and the border are. */
const COLUMNS = Array.from({ length: WIDE * HIGH }, (_, i) => {
  const [a, b] = [i % WIDE, Math.floor(i / WIDE)];
  const [x, z] = [a + 0.5 * (b & 1) - WIDE / 2, (b - HIGH / 2) * ROW];
  let [place, first] = [0, Infinity];
  MIDDLES.forEach(([u, v], one) => {
    const far = Math.hypot(u - x, v - z);
    if (far < first) [place, first] = [one, far];
  });
  const [u, v] = [x - MIDDLES[place][0], z - MIDDLES[place][1]];
  const edge = ACROSS / 2 - Math.max(...SIDES.map(([p, q]) => Math.abs(u * p + v * q)));
  const rough = chance.smooth(x * 0.12 + 9, z * 0.12 + 9);
  return { x, z, place, first, edge, uneven: chance.at(a, b), rough };
});
const outside = ({ first }) => first - ACROSS * 0.56;

/** The ground of each kind: [height, colour, how wet it is]. */
const GROUNDS = {
  water: ({ edge, rough }) => [
    -0.55 - 0.9 * slope(0.6, 2.2, edge) - rough * 0.5,
    blend(tones.sand, tones.wet, slope(0.5, 2, edge)),
    1,
  ],
  meadow: ({ uneven, rough }) => [1.25 + rough * 0.9, blend(tones.moss, tones.grass, uneven * 0.8), 0.1],
  mud: ({ uneven, rough }) => [0.55 + rough * 0.35, blend(tones.mud, tones.dark, uneven), 0.85],
  stone: ({ first, uneven, rough }) => [
    1.55 + uneven * uneven * 1.25 * slope(0.6, 3.2, first) + rough * 0.7,
    blend(tones.basalt, tones.light, uneven),
    0.1,
  ],
  volcano({ x, z, uneven }) {
    const far = Math.hypot(x, z);
    const crater = far < 1.9 ? (1.9 - far) * 1.9 : 0;
    const height = 1.2 + 10.5 * Math.max(0, 1 - far / 6.6) ** 1.25 - crater + uneven * 0.5;
    const flows = Math.abs(Math.atan2(x + Math.sin(z) * 0.3, z) - 0.55) * far < 0.55 && far > 1;
    if (far < 1.7) return [height, LAVA, 0.1, 0.8];
    return flows
      ? [height, LAVA, 0.1, 0.5]
      : [height, blend(tones.burnt, tones.basalt, slope(2, 6, far)), 0.1];
  },
};
function shore(column) {
  const { uneven, rough } = column;
  const height = 0.5 - outside(column) * 0.75 + (uneven - 0.5) * 1.3 + (rough - 0.5) * 3;
  return [height < -3.6 ? SEA : height, blend(tones.basalt, tones.wet, 0.6), 1];
}
function pathOf(ground, uneven, mark) {
  const height = (ground === 'water' ? 0.35 : 0.95) + (uneven - 0.5) * 0.1;
  const stone = blend(tones.basalt, tones.light, 0.2);
  return mark ? [height, blend(stone, mark.color, mark.share), 0.2, mark.own] : [height, stone, 0.2];
}
/** The island as the stage lays it (see there), and the light that it throws. marks: for each territory nothing, or the
 *  light of its path: { color, share, own, raised }. */
export function land(grounds, marks) {
  const heights = new Float32Array(COLUMNS.length * 4);
  const paints = new Uint8Array(COLUMNS.length * 4);
  const shine = new Uint8Array(COLUMNS.length * 4);
  COLUMNS.forEach((column, i) => {
    const { place, edge, uneven } = column;
    const mark = marks[place];
    const isPath = edge < PATH && place !== VOLCANO;
    const [height, color, wet, own = 0] =
      outside(column) > 0
        ? shore(column)
        : isPath
          ? pathOf(grounds[place], uneven, mark)
          : GROUNDS[grounds[place]](column);
    const up = mark?.raised && outside(column) <= 0 ? RAISED : 0;
    heights.set([height + up + (height > SEA ? (uneven - 0.5) * 0.22 : 0), wet, uneven, 0], i * 4);
    paints.set([...color.map(v => Math.sqrt(Math.min(1, v)) * 255), own * 255], i * 4);
    if (own)
      shine.set(
        color.map(v => 255 * Math.min(1, v * own * 3.2)),
        i * 4,
      );
  });
  return { lattice: 'hexagon', wide: WIDE, high: HIGH, heights, paints, shine, smoke: smoke(0) };
}
/** Between two islands, column by column: for a ground that changes under the eyes of the reader. */
export function changing(from, to, t) {
  const mixed = name => to[name].map((v, i) => from[name][i] + (v - from[name][i]) * t);
  return { ...to, heights: mixed('heights'), paints: mixed('paints'), shine: mixed('shine') };
}
/** The column of a point of the plane, or nothing outside the sheet. */
export function columnAt(x, z) {
  const b = Math.round(z / ROW + HIGH / 2);
  const a = Math.round(x + WIDE / 2 - 0.5 * (b & 1));
  return a < 0 || b < 0 || a >= WIDE || b >= HIGH ? null : b * WIDE + a;
}
/** The territory of a column, or nothing on the shore. */
export const territory = column => (outside(COLUMNS[column]) > 0 ? null : COLUMNS[column].place);
