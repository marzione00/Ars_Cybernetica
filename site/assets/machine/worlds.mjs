// Planets with random feedbacks: the temperature of each one from the beginning until it is lost, or to the end.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { Worlds } from '../system/values.mjs';
import { RANGE, SPAN } from '../system/worlds.mjs';
import { axes } from './axes.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const YEARS = SPAN / 10; // thousands of millions of years

function drawing({ courses, lived, end }) {
  const [low, high] = RANGE;
  const across = it`miliardi di anni`;
  const plane = axes([0, YEARS], [low - 4, high + 4], { across, up: it`gradi`, height: 330 });
  const point = (temperature, k) => `${plane.x((k / end) * YEARS)} ${plane.y(temperature)}`;
  const points = courses.map(course => course.map(point));
  const lines = courses.map((_, i) => svg('path', { class: lived[i] ? 'curve one' : 'curve lost' }));
  const ends = courses.map((course, i) => {
    const [x, y] = points[i].at(-1).split(' ');
    return !lived[i] && svg('circle', { class: 'gone', cx: x, cy: y, r: 2.5 });
  });
  const told = svg('text', { class: 'note name', x: plane.right, y: plane.top + 6, 'text-anchor': 'end' });
  // The planets that last are drawn after the others, and stay above them.
  const order = [...lines.keys()].sort((a, b) => lived[a] - lived[b]);
  const node = svg(
    'svg',
    {
      class: 'plot many worlds',
      viewBox: `0 0 ${plane.width} ${plane.height}`,
      role: 'img',
      'aria-label': it`Temperatura di ciascun pianeta nel tempo`,
    },
    plane.node,
    RANGE.map(v => svg('path', { class: 'zero', d: `M${plane.left} ${plane.y(v)}H${plane.right}` })),
    order.map(i => lines[i]),
    ends,
    told,
  );
  const at = moment => {
    let left = 0;
    lines.forEach((line, i) => {
      line.setAttribute('d', `M${points[i].slice(0, moment + 1).join('L')}`);
      const gone = !lived[i] && moment >= courses[i].length - 1;
      if (ends[i]) ends[i].setAttribute('opacity', gone ? 1 : 0);
      if (!gone) left++;
    });
    told.textContent = it`ancora abitabili: ${whole(left)}`;
  };
  return { node, at };
}
const legend = () =>
  el(
    'ul',
    { class: 'legend worlds' },
    el('li', { class: 'one' }, it`abitabile fino alla fine`),
    el('li', { class: 'lost' }, it`perduto`),
  );
/** The whole course, for a page that does not move. */
export function atEnd(value) {
  const { node, at } = drawing(value);
  at(value.end);
  return el('figure', { class: 'chart' }, node, legend());
}
export const isWorlds = value => value instanceof Worlds;

export function worlds(step, work) {
  const last = lastOf(work, step.item, isWorlds);
  if (!last) return nothing(it`Nessun pianeta è ancora stato formato.`);
  const { value } = last;
  return film(
    {
      drawing: drawing(value),
      legend: legend(),
      curve: { node: null, at: () => {} },
      end: value.end,
      whole: true,
      unit: it`periodi di venticinque milioni di anni`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
