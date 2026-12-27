// The game of life, generation after generation: the board with its living places, and below how many they are.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { Garden } from '../system/values.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const [WIDTH, SIDE, CURVE] = [640, 380, 90]; // the drawing, the board in it, the curve
const TOP = 0.12; // the share at the top of the curve: the first generations may go beyond it
const ROW = Math.sqrt(3) / 2; // the height of a row of hexagons, against the width of one

/** The outline of a place whose centre is at a point, a little smaller than the place. */
const outlines = {
  square: r => `m${-r} ${-r}h${2 * r}v${2 * r}h${-2 * r}z`,
  hexagon: r => {
    const [a, b] = [r * 1.1547, r * 0.57735];
    return `m0 ${-a}l${r} ${b}v${a}l${-r} ${b}l${-r} ${-b}v${-a}z`;
  },
};
/** Where the places of a board stand: at(i) is the centre of each. */
function grid({ lattice, n }) {
  const hexagons = lattice === 'hexagon';
  const step = SIDE / (hexagons ? n + 0.5 : n);
  const high = hexagons ? step * (ROW * (n - 1) + 1.155) : SIDE;
  const left = (WIDTH - SIDE) / 2;
  const at = i => {
    const [x, y] = [i % n, Math.floor(i / n)];
    return hexagons
      ? [left + step * (x + 0.5 + (y % 2) / 2), step * (0.5775 + y * ROW)]
      : [left + step * (x + 0.5), step * (y + 0.5)];
  };
  const outline = outlines[lattice](Number((step * 0.44).toFixed(2)));
  const draw = places => places.map(i => at(i)).map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}${outline}`);
  return { left, high, draw };
}
function drawing(value) {
  const { frames, n, half } = value;
  const { left, high, draw } = grid(value);
  const living = svg('path', { class: 'lit' });
  const end = frames.length - 1;
  const most = Math.ceil(Math.min(TOP * n * n, Math.max(...frames.map(({ length }) => length), 1)));
  const foot = high + 26 + CURVE;
  const at = t => [left + (SIDE * t) / end, foot - (CURVE * Math.min(most, frames[t].length)) / most];
  const every = Math.max(1, Math.floor(end / 300));
  const line = frames.flatMap((_, t) =>
    t % every && t !== end
      ? []
      : [
          at(t)
            .map(v => v.toFixed(1))
            .join(' '),
        ],
  );
  const cursor = svg('circle', { class: 'cursor', r: 4 });
  const node = svg(
    'svg',
    { class: 'garden', viewBox: `0 0 ${WIDTH} ${Math.round(foot + 26)}`, 'aria-hidden': 'true' },
    svg('rect', { class: 'ground', x: left - 4, y: -1, width: SIDE + 8, height: high + 2 }),
    living,
    svg('path', { class: 'axis', d: `M${left} ${foot - CURVE}V${foot}H${left + SIDE}` }),
    half !== null && svg('path', { class: 'middle', d: `M${at(half)[0]} ${foot - CURVE}V${foot}` }),
    svg('path', { class: 'course', d: 'M' + line.join('L') }),
    cursor,
    svg('text', { class: 'note', x: left, y: foot + 18 }, it`posti occupati, uno per generazione`),
    svg('text', { class: 'note', x: left - 8, y: foot - CURVE + 10, 'text-anchor': 'end' }, `${most}`),
    svg('text', { class: 'note', x: left - 8, y: foot + 4, 'text-anchor': 'end' }, '0'),
  );
  return {
    node,
    at: t => {
      living.setAttribute('d', draw([...frames[t]]).join(''));
      const [x, y] = at(t);
      cursor.setAttribute('cx', x);
      cursor.setAttribute('cy', y);
      node.dataset.places = n * n;
    },
  };
}
/** The whole course, for a page that does not move. */
export function atEnd(course) {
  const { node, at } = drawing(course);
  at(course.frames.length - 1);
  return el('figure', { class: 'chart' }, node);
}
export const isGarden = value => value instanceof Garden;

export function garden(step, work) {
  const last = lastOf(work, step.item, isGarden);
  if (!last) return nothing(it`Nessun posto è ancora stato occupato.`);
  const { value } = last;
  return film(
    {
      drawing: drawing(value),
      legend: null,
      curve: { node: null, at: () => {} },
      end: value.frames.length - 1,
      whole: true,
      unit: it`generazione`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
