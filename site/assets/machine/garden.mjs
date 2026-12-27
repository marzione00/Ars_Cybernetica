// The game of life, generation after generation: the board with its living places, and below how many they are.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { centre, extent, outline } from '../figures/life/places.mjs';
import { Garden } from '../system/values.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const [WIDTH, SIDE, CURVE] = [640, 380, 90]; // the drawing, the board in it, the curve
const TOP = 0.12; // the share at the top of the curve: the first generations may go beyond it
const FULL = 0.88; // how much of its room a place takes

/** The board in the drawing: where it begins, how high it is, and the path of some of its places. */
function grid({ lattice, n }) {
  const [across, down] = extent(lattice, n, n);
  const step = SIDE / across;
  const left = (WIDTH - SIDE) / 2;
  const shape = outline(lattice, step * FULL);
  const place = i => {
    const [x, y] = centre(lattice, i % n, Math.floor(i / n));
    return `M${(left + step * x).toFixed(1)} ${(step * y).toFixed(1)}${shape}`;
  };
  return { left, high: step * down, draw: places => places.map(place).join('') };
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
      living.setAttribute('d', draw([...frames[t]]));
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
      end: value.frames.length - 1,
      whole: true,
      unit: it`generazione`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
