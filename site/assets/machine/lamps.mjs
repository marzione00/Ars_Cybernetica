// The lamps of a network, stroke after stroke: a column for each lamp, a row for each stroke, from the top. After the
// middle, the lamps that would be in another state if one of them had been touched are marked.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { Lamps } from '../system/values.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const [WIDTH, TOP, MOST] = [640, 8, 120]; // MOST is how many rows are drawn: a longer course shows its last ones

const squares = (cells, side) =>
  cells.map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}h${side}v${side}h-${side}z`).join('');

function drawing({ rows, twin, half }) {
  const n = rows[0].length;
  const shown = Math.min(rows.length, MOST);
  const from = rows.length - shown;
  const step = Math.min((WIDTH - 60) / n, 9);
  const side = Math.max(1.2, step * 0.82).toFixed(1);
  const left = (WIDTH + 40 - step * n) / 2;
  const height = Math.round(TOP * 2 + step * shown);
  const place = (i, t) => [left + i * step, TOP + (t - from) * step];
  const [lit, other] = ['lit', 'other'].map(name => svg('path', { class: name }));
  const marks = [from, half, rows.length - 1].filter((t, i, list) => t >= from && list.indexOf(t) === i);
  const node = svg(
    'svg',
    { class: 'lamps', viewBox: `0 0 ${WIDTH} ${height}`, 'aria-hidden': 'true' },
    half >= from &&
      svg('path', { class: 'middle', d: `M${left - 6} ${place(0, half)[1] - 1}H${left + step * n + 6}` }),
    lit,
    other,
    marks.map(t =>
      svg('text', { class: 'note', x: left - 10, y: place(0, t)[1] + 5, 'text-anchor': 'end' }, whole(t)),
    ),
  );
  const at = stroke => {
    const [on, wrong] = [[], []];
    for (let t = from; t <= Math.min(stroke, rows.length - 1); t++)
      for (let i = 0; i < n; i++) {
        if (t >= half && twin[t - half][i] !== rows[t][i]) wrong.push(place(i, t));
        else if (rows[t][i]) on.push(place(i, t));
      }
    lit.setAttribute('d', squares(on, side));
    other.setAttribute('d', squares(wrong, side));
  };
  return { node, at };
}
const legend = () =>
  el(
    'ul',
    { class: 'legend lamps' },
    el('li', { class: 'lit' }, it`accesa`),
    el('li', { class: 'other' }, it`diversa, se una lampada è stata toccata`),
  );
/** The whole course, for a page that does not move. */
export function atEnd(course) {
  const { node, at } = drawing(course);
  at(course.rows.length - 1);
  return el('figure', { class: 'chart' }, node, legend());
}
export const isLamps = value => value instanceof Lamps;

export function lamps(step, work) {
  const last = lastOf(work, step.item, isLamps);
  if (!last) return nothing(it`Nessuna lampada è ancora stata accesa.`);
  const { value } = last;
  return film(
    {
      drawing: drawing(value),
      legend: legend(),
      curve: { node: null, at: () => {} },
      end: value.rows.length - 1,
      whole: true,
      unit: it`rintocco`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
