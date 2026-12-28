// Flocks that live apart: the animals of each one until it is gone, or for a century.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { CENTURY } from '../system/populations.mjs';
import { Flocks } from '../system/values.mjs';
import { axes, room } from './axes.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

function drawing({ courses }) {
  const [, most] = room(courses.flat());
  const plane = axes([0, CENTURY], [0, most], { across: it`anni`, up: it`animali`, height: 330 });
  const lasting = courses.map(course => course.at(-1) > 0);
  const points = courses.map(course => course.map((animals, year) => `${plane.x(year)} ${plane.y(animals)}`));
  const lines = courses.map((_, i) => svg('path', { class: lasting[i] ? 'curve lasting' : 'curve lost' }));
  const ends = courses.map(
    (course, i) =>
      !lasting[i] && svg('circle', { class: 'gone', cx: plane.x(course.length - 1), cy: plane.y(0), r: 3 }),
  );
  const told = svg('text', { class: 'note name', x: plane.right, y: plane.top + 6, 'text-anchor': 'end' });
  // Those that vanish are drawn after the others, and stay above them.
  const order = [...lines.keys()].sort((a, b) => lasting[b] - lasting[a]);
  const node = svg(
    'svg',
    {
      class: 'plot many flocks',
      viewBox: `0 0 ${plane.width} ${plane.height}`,
      role: 'img',
      'aria-label': it`Animali di ciascun branco nel tempo`,
    },
    plane.node,
    order.map(i => lines[i]),
    ends,
    told,
  );
  const at = year => {
    let left = 0;
    lines.forEach((line, i) => {
      line.setAttribute('d', `M${points[i].slice(0, year + 1).join('L')}`);
      const gone = !lasting[i] && year >= courses[i].length - 1;
      if (ends[i]) ends[i].setAttribute('opacity', gone ? 1 : 0);
      if (!gone) left++;
    });
    told.textContent = it`branchi rimasti: ${whole(left)}`;
  };
  return { node, at };
}
const legend = () =>
  el(
    'ul',
    { class: 'legend flocks' },
    el('li', { class: 'lasting' }, it`presente dopo cento anni`),
    el('li', { class: 'lost' }, it`scomparso`),
  );
/** The whole course, for a page that does not move. */
export function atEnd(value) {
  const { node, at } = drawing(value);
  at(CENTURY);
  return el('figure', { class: 'chart' }, node, legend());
}
export const isFlocks = value => value instanceof Flocks;

export function flocks(step, work) {
  const last = lastOf(work, step.item, isFlocks);
  if (!last) return nothing(it`Nessun branco è ancora stato formato.`);
  return film(
    {
      drawing: drawing(last.value),
      legend: legend(),
      end: CENTURY,
      whole: true,
      unit: it`anno`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
