// The service of an office, day by day: every place with the detector that stands in it, the alarms of the day, and
// below how many detectors are on trial, on duty and kept as memory, with the strangers that have arrived.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { DUTY, MEMORY, TRIAL, inState } from '../system/office.mjs';
import { Watch } from '../system/values.mjs';
import { axes } from './axes.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const [WIDTH, MARGIN] = [640, 14];
const CLASSES = { [TRIAL]: 'trial', [DUTY]: 'duty', [MEMORY]: 'memory' };
const STATES = [
  ['trial', it`in prova`],
  ['duty', it`in servizio`],
  ['memory', it`memoria`],
  ['right', it`allarme per una scheda estranea`],
  ['wrong', it`falso allarme`],
];

function byDay(alarms) {
  const days = new Map();
  for (const alarm of alarms) days.set(alarm.day, [...(days.get(alarm.day) ?? []), alarm]);
  return days;
}
/** The places of an office as a drawing of its own, in a given width: { parts, height, at(day) }. */
function places({ states, alarms }, width, columns = Math.ceil(Math.sqrt(states[0].length * 4))) {
  const step = (width - 2 * MARGIN) / columns;
  const side = Math.min(20, step * 0.68);
  const cells = Array.from(states[0], (_, i) => {
    const [x, y] = [i % columns, Math.floor(i / columns)].map(v => MARGIN + (v + 0.5) * step - side / 2);
    return svg('rect', { x: x.toFixed(1), y: y.toFixed(1), width: side.toFixed(1), height: side.toFixed(1) });
  });
  const rung = byDay(alarms);
  const at = day => {
    const now = Math.min(day, states.length - 1);
    const names = Array.from(states[now], state => CLASSES[state]);
    for (const { place, own } of rung.get(now) ?? []) names[place] += own ? ' wrong' : ' right';
    cells.forEach((cell, i) => cell.setAttribute('class', names[i]));
  };
  return { parts: cells, height: Math.round(2 * MARGIN + step * Math.ceil(cells.length / columns)), at };
}
function drawing(watch) {
  const { parts, height, at } = places(watch, WIDTH);
  const node = svg(
    'svg',
    { class: 'office', viewBox: `0 0 ${WIDTH} ${height}`, 'aria-hidden': 'true' },
    parts,
  );
  return { node, at };
}
/** How many detectors are in each state, with the strangers that arrive marked under the days: { node, at(day) }. */
function course(watch) {
  const { states, visits } = watch;
  const plane = axes([0, states.length], [0, states[0].length * 1.04], { across: it`giorni`, height: 210 });
  const line = state =>
    states.map((one, day) => `${day ? 'L' : 'M'}${plane.x(day)} ${plane.y(inState(one, state))}`).join('');
  const cursor = svg('path', { class: 'cursor' });
  const node = svg(
    'svg',
    {
      class: 'plot staff',
      viewBox: `0 0 ${plane.width} ${plane.height}`,
      role: 'img',
      'aria-label': it`Rilevatori in prova, in servizio e conservati come memoria, giorno per giorno`,
    },
    plane.node,
    [TRIAL, DUTY, MEMORY].map(state => svg('path', { class: 'curve ' + CLASSES[state], d: line(state) })),
    visits.map(({ day, found }) =>
      svg('circle', { class: found ? 'found' : 'missed', cx: plane.x(day), cy: plane.top + 6, r: 3 }),
    ),
    cursor,
  );
  const at = day => cursor.setAttribute('d', `M${plane.x(day)} ${plane.top}V${plane.bottom}`);
  return { node, at };
}
const legend = () => [
  el(
    'ul',
    { class: 'legend staff' },
    STATES.map(([state, name]) => el('li', { class: state }, name)),
  ),
  el(
    'p',
    { class: 'aside' },
    it`Sotto, le linee contano i rilevatori in ciascuno stato; in alto, un cerchio pieno è una scheda estranea scoperta, uno vuoto una sfuggita.`,
  ),
];
export const isService = value => value instanceof Watch;

/** A service at its last day, for a page that is read without running the program. */
export function atEnd(watch) {
  const [places, curve] = [drawing(watch), course(watch)];
  for (const { at } of [places, curve]) at(watch.days);
  return el('figure', { class: 'chart' }, places.node, legend(), curve.node);
}

export function office(step, work) {
  const last = lastOf(work, step.item, isService);
  if (!last) return nothing(it`Nessun ufficio è ancora entrato in servizio.`);
  const { value } = last;
  return film(
    {
      drawing: drawing(value),
      legend: legend(),
      curve: course(value),
      end: value.days,
      whole: true,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
