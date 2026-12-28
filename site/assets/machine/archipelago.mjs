// An archipelago seen from above: the islets that are inhabited, year after year, and their share below.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { generator } from '../system/random.mjs';
import { Archipelago } from '../system/values.mjs';
import { axes } from './axes.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const WIDTH = 640;
const TALL = 260;
/** The places of the islets, always the same for a number of them: a grid whose points have been moved a little. */
function placed(n) {
  const across = Math.ceil(Math.sqrt((n * WIDTH) / TALL));
  const down = Math.ceil(n / across);
  const [dx, dy] = [WIDTH / across, TALL / down];
  const chance = generator(17);
  const size = Math.min(dx, dy) * 0.3;
  return {
    size,
    points: Array.from({ length: n }, (_, i) => [
      Math.round(((i % across) + 0.5 + 0.36 * (chance.share() - 0.5)) * dx * 10) / 10,
      Math.round((Math.floor(i / across) + 0.5 + 0.36 * (chance.share() - 0.5)) * dy * 10) / 10,
    ]),
  };
}
const hexagon = ([x, y], r) =>
  'M' +
  Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i;
    return `${(x + r * Math.cos(angle)).toFixed(1)} ${(y + r * Math.sin(angle) * 0.86).toFixed(1)}`;
  }).join('L') +
  'Z';

function drawing({ years, barren }) {
  const { points, size } = placed(barren.length);
  const marks = points.map((point, i) =>
    svg('path', { class: barren[i] ? 'islet barren' : 'islet', d: hexagon(point, size) }),
  );
  const told = svg('text', { class: 'note name', x: WIDTH - 6, y: TALL + 22, 'text-anchor': 'end' });
  const node = svg(
    'svg',
    {
      class: 'plot archipelago',
      viewBox: `0 0 ${WIDTH} ${TALL + 32}`,
      role: 'img',
      'aria-label': it`Isolotti abitati e vuoti`,
    },
    marks,
    told,
  );
  const at = year => {
    marks.forEach((mark, i) => {
      if (!barren[i]) mark.setAttribute('class', years[year][i] ? 'islet lit' : 'islet');
    });
    told.textContent = it`isolotti abitati: ${whole(years[year].filter(Boolean).length)} su ${whole(barren.length)}`;
  };
  return { node, at };
}
/** The share of the islets that are inhabited, with a mark on the year. */
function course({ years, barren }) {
  const end = years.length - 1;
  const plane = axes([0, end], [0, 1], { across: it`anni`, up: it`quota abitata`, height: 190 });
  const share = years.map(lit => lit.filter(Boolean).length / barren.length);
  const cursor = svg('path', { class: 'zero' });
  const node = svg(
    'svg',
    { class: 'plot', viewBox: `0 0 ${plane.width} ${plane.height}`, 'aria-hidden': 'true' },
    plane.node,
    cursor,
    svg('path', {
      class: 'curve one',
      d: `M${share.map((value, year) => `${plane.x(year)} ${plane.y(value)}`).join('L')}`,
    }),
  );
  const at = year => cursor.setAttribute('d', `M${plane.x(year)} ${plane.top}V${plane.bottom}`);
  return { node, at };
}
const legend = barren =>
  el(
    'ul',
    { class: 'legend islets' },
    el('li', { class: 'lit' }, it`abitato`),
    el('li', { class: 'empty' }, it`vuoto`),
    barren && el('li', { class: 'barren' }, it`perduto`),
  );
/** The whole course, for a page that does not move. */
export function atEnd(value) {
  const [above, below] = [drawing(value), course(value)];
  for (const one of [above, below]) one.at(value.years.length - 1);
  return el('figure', { class: 'chart' }, above.node, legend(value.barren.some(Boolean)), below.node);
}
export const isArchipelago = value => value instanceof Archipelago;

export function archipelago(step, work) {
  const last = lastOf(work, step.item, isArchipelago);
  if (!last) return nothing(it`Nessun arcipelago è ancora stato formato.`);
  const { value } = last;
  return film(
    {
      drawing: drawing(value),
      legend: legend(value.barren.some(Boolean)),
      curve: course(value),
      end: value.years.length - 1,
      whole: true,
      unit: it`anno`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
