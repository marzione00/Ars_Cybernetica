// A network of machines and the course of a card in it. The map shows every machine in its state at one moment, with the
// links along which the card has passed; under it, how many machines carry the card, day by day.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { carrying } from '../system/outbreak.mjs';
import { plan } from '../figures/engine/net.mjs';
import { Network, Outbreak } from '../system/values.mjs';
import { axes, room } from './axes.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const WIDTH = 640;

/** A network as a drawing of its own; at(day) shows the outbreak on that day. */
export function chart(network, outbreak = null) {
  const { parts, height, at } = plan(network, outbreak, WIDTH);
  const size = { class: 'net', viewBox: `0 0 ${WIDTH} ${height}`, 'aria-hidden': 'true' };
  return { node: svg('svg', size, parts), at };
}
/** The number of machines that carry the card, with a cursor on the day: { node, at(day) }. */
function course(outbreak) {
  const list = carrying(outbreak);
  const end = outbreak.end || 1;
  const plane = axes([0, end], room([0, ...list.map(([, n]) => n)]), { across: it`giorni`, height: 170 });
  const cursor = svg('path', { class: 'cursor' });
  const steps = list.map(([t, n], i) => `${i ? 'H' : 'M'}${plane.x(t)}${i ? 'V' : ' '}${plane.y(n)}`);
  const node = svg(
    'svg',
    {
      class: 'plot',
      viewBox: `0 0 ${plane.width} ${plane.height}`,
      role: 'img',
      'aria-label': it`Macchine colpite, giorno per giorno`,
    },
    plane.node,
    svg('path', { class: 'curve four', d: steps.join('') }),
    cursor,
  );
  const at = day => cursor.setAttribute('d', `M${plane.x(day)} ${plane.top}V${plane.bottom}`);
  return { node, at };
}
const STATES = [
  ['well', it`mai colpita`],
  ['carrying', it`colpita`],
  ['found', it`scoperta e ripulita`],
  ['shielded', it`protetta`],
];
export const states = ({ shielded }) =>
  el(
    'ul',
    { class: 'legend states' },
    STATES.filter(([state]) => state !== 'shielded' || shielded.size).map(([state, name]) =>
      el('li', { class: state }, name),
    ),
  );
export const isNetwork = value => value instanceof Network || value instanceof Outbreak;

export function map(step, work) {
  const last = lastOf(work, step.item, isNetwork);
  if (!last) return nothing(it`Nessuna rete è ancora stata costruita.`);
  const { value } = last;
  if (value instanceof Network)
    return { node: el('figure', { class: 'chart' }, chart(value).node), update: () => {} };
  return film(
    {
      drawing: chart(value.network, value),
      legend: states(value.network),
      curve: course(value),
      end: value.end,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
