// What the views of many quantities share: a column for each one, which rises and falls, and the curves of all of them
// with a cursor on the moment. «rows» holds, for each moment, the value of every quantity.
import { svg } from '../common/dom.mjs';
import { whole } from '../common/numbers.mjs';
import { axes, room } from './axes.mjs';

const [WIDTH, HEIGHT, MARGIN] = [640, 150, 34];
const POINTS = 400; // of a curve

/**
 * The columns: { node, at(moment) }. They stand on «base», between the values «low» and «high»; «marks» are the values
 * where a dashed line passes, classOf(i, moment) the classes of a column.
 */
export function columns({ rows, low, high, base = low, marks, classOf }) {
  const count = rows[0].length;
  const step = (WIDTH - 2 * MARGIN) / count;
  const wide = Math.min(46, step * 0.6);
  const [top, foot] = [8, HEIGHT - 24];
  const y = value => foot - ((Math.max(low, Math.min(high, value)) - low) / (high - low)) * (foot - top);
  const middle = i => MARGIN + (i + 0.5) * step;
  const bars = rows[0].map((_, i) =>
    svg('rect', { x: (middle(i) - wide / 2).toFixed(1), width: wide.toFixed(1) }),
  );
  const node = svg(
    'svg',
    { class: 'bars', viewBox: `0 0 ${WIDTH} ${HEIGHT}`, 'aria-hidden': 'true' },
    bars,
    marks.map(value => svg('path', { class: 'mark', d: `M${MARGIN / 2} ${y(value)}H${WIDTH - MARGIN / 2}` })),
    bars.map((_, i) =>
      svg('text', { class: 'note', x: middle(i), y: HEIGHT - 6, 'text-anchor': 'middle' }, whole(i + 1)),
    ),
  );
  const at = moment => {
    const now = Math.min(Math.round(moment), rows.length - 1);
    bars.forEach((bar, i) => {
      const [a, b] = [y(base), y(rows[now][i])];
      bar.setAttribute('y', Math.min(a, b).toFixed(1));
      bar.setAttribute('height', Math.max(1, Math.abs(a - b)).toFixed(1));
      bar.setAttribute('class', classOf(i, now));
    });
  };
  return { node, at };
}
/**
 * The curves: { node, at(moment) }. «lasts» is how much time the rows cover, «events» the times where a line passes,
 * hue(i) the class of a curve.
 */
export function courses({ rows, lasts, across, about, hue, events = [], limits = [] }) {
  const last = rows.length - 1;
  const time = row => (row / last) * lasts;
  const plane = axes([0, lasts], room([...rows.flat(), ...limits]), { across, height: 250 });
  const every = Math.max(1, Math.ceil(last / POINTS));
  const moments = rows.map((_, row) => row).filter(row => row % every === 0 || row === last);
  const line = i =>
    moments.map((row, k) => `${k ? 'L' : 'M'}${plane.x(time(row))} ${plane.y(rows[row][i])}`).join('');
  const upright = x => `M${x} ${plane.top}V${plane.bottom}`;
  const cursor = svg('path', { class: 'cursor' });
  const node = svg(
    'svg',
    {
      class: 'plot many',
      viewBox: `0 0 ${plane.width} ${plane.height}`,
      role: 'img',
      'aria-label': about,
    },
    plane.node,
    limits.map(value => svg('path', { class: 'zero', d: `M${plane.left} ${plane.y(value)}H${plane.right}` })),
    events.map(t => svg('path', { class: 'event', d: upright(plane.x(t)) })),
    rows[0].map((_, i) => svg('path', { class: `curve ${hue(i)}`, d: line(i) })),
    cursor,
  );
  const at = moment => cursor.setAttribute('d', upright(plane.x(time(moment))));
  return { node, at };
}
