// Places seen from above, as they are peopled and emptied, and below the share of them that is occupied. They are the
// islets of an archipelago, year after year, or those where prey and predators pursue each other, week after week.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { generator } from '../system/random.mjs';
import { inhabited, pursued } from '../system/communities.mjs';
import { Archipelago, Pursuit } from '../system/values.mjs';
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

/**
 * What a value shows: how many times are drawn and what their unit is; the class of a place at a time; a sentence on
 * the time; the curves, as shares of the places; the classes of the legend with their names.
 */
function islets({ years, barren }) {
  const share = lit => lit.filter(Boolean).length;
  return {
    size: barren.length,
    end: years.length - 1,
    unit: it`anno`,
    across: it`anni`,
    label: it`Isolotti abitati e vuoti`,
    kind: (year, i) => (barren[i] ? 'barren' : years[year][i] ? 'lit' : ''),
    told: year => it`isolotti abitati: ${whole(share(years[year]))} su ${whole(barren.length)}`,
    curves: [{ up: it`quota abitata`, hue: 'one', shares: years.map(lit => share(lit) / barren.length) }],
    legend: [
      ['lit', it`abitato`],
      ['empty', it`vuoto`],
      ...(barren.some(Boolean) ? [['barren', it`perduto`]] : []),
    ],
  };
}
function places({ weeks }) {
  const size = weeks[0].length;
  const [prey, hunted] = [inhabited(weeks), pursued(weeks)];
  return {
    size,
    end: weeks.length - 1,
    unit: it`settimana`,
    across: it`settimane`,
    label: it`Posti vuoti, posti con le prede e posti dove sono arrivati i predatori`,
    kind: (week, i) => ['', 'lit', 'hunted'][weeks[week][i]],
    told: week =>
      it`posti con le prede: ${whole(prey[week] * size)}, con i predatori: ${whole(hunted[week] * size)}`,
    curves: [
      { up: it`quota dei posti`, hue: 'one', shares: prey },
      { hue: 'two', shares: hunted },
    ],
    legend: [
      ['lit', it`prede`],
      ['hunted', it`prede e predatori`],
      ['empty', it`vuoto`],
    ],
  };
}
const shownOf = value => (value instanceof Pursuit ? places(value) : islets(value));

function drawing({ size: n, kind, label, told: say }) {
  const { points, size } = placed(n);
  const marks = points.map(point => svg('path', { d: hexagon(point, size) }));
  const told = svg('text', { class: 'note name', x: WIDTH - 6, y: TALL + 22, 'text-anchor': 'end' });
  const node = svg(
    'svg',
    {
      class: 'plot archipelago',
      viewBox: `0 0 ${WIDTH} ${TALL + 32}`,
      role: 'img',
      'aria-label': label,
    },
    marks,
    told,
  );
  const at = time => {
    marks.forEach((mark, i) => mark.setAttribute('class', `islet ${kind(time, i)}`.trim()));
    told.textContent = say(time);
  };
  return { node, at };
}
/** The shares of the places in time, with a mark on the present. */
function course({ end, across, curves }) {
  const plane = axes([0, end], [0, 1], { across, up: curves[0].up, height: 190 });
  const cursor = svg('path', { class: 'zero' });
  const node = svg(
    'svg',
    { class: 'plot', viewBox: `0 0 ${plane.width} ${plane.height}`, 'aria-hidden': 'true' },
    plane.node,
    cursor,
    curves.map(({ hue, shares }) =>
      svg('path', {
        class: `curve ${hue}`,
        d: `M${shares.map((value, time) => `${plane.x(time)} ${plane.y(value)}`).join('L')}`,
      }),
    ),
  );
  const at = time => cursor.setAttribute('d', `M${plane.x(time)} ${plane.top}V${plane.bottom}`);
  return { node, at };
}
const legend = ({ legend: kinds }) =>
  el(
    'ul',
    { class: 'legend islets' },
    kinds.map(([kind, name]) => el('li', { class: kind }, name)),
  );
/** The whole course, for a page that does not move. */
export function atEnd(value) {
  const shown = shownOf(value);
  const [above, below] = [drawing(shown), course(shown)];
  for (const one of [above, below]) one.at(shown.end);
  return el('figure', { class: 'chart' }, above.node, legend(shown), below.node);
}
export const isArchipelago = value => value instanceof Archipelago || value instanceof Pursuit;

export function archipelago(step, work) {
  const last = lastOf(work, step.item, isArchipelago);
  if (!last) return nothing(it`Nessun arcipelago è ancora stato formato.`);
  const shown = shownOf(last.value);
  return film(
    {
      drawing: drawing(shown),
      legend: legend(shown),
      curve: course(shown),
      end: shown.end,
      whole: true,
      unit: shown.unit,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
