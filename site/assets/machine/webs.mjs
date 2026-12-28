// Communities of species joined at random: the links of the first one, and the eigenvalues of all of them, which gather
// in an ellipse around −1. A community is stable when none of its eigenvalues passes the line of zero.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { Webs } from '../system/values.mjs';
import { axes } from './axes.mjs';
import { lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const [WIDTH, HEIGHT] = [640, 320];
const RING = { x: 116, y: 146, r: 100 };
const PLANE = 236; // where the plane of the eigenvalues begins

const place = (i, n) => {
  const angle = (2 * Math.PI * i) / n - Math.PI / 2;
  return [RING.x + RING.r * Math.cos(angle), RING.y + RING.r * Math.sin(angle)].map(v => v.toFixed(1));
};
/** The species around a ring; the pairs in which one eats the other have a colour of their own. */
function ring({ size, all: [{ links }] }) {
  const line = hunts =>
    links
      .filter(([, , hunt]) => hunt === hunts)
      .map(([a, b]) => `M${place(a, size).join(' ')}L${place(b, size).join(' ')}`)
      .join('');
  return [
    svg('path', { class: 'tie', d: line(false) }),
    svg('path', { class: 'tie hunt', d: line(true) }),
    svg('path', {
      class: 'species',
      d: Array.from({ length: size }, (_, i) => `M${place(i, size).join(' ')}h0`).join(''),
    }),
  ];
}
function drawing({ size, all, axes: [across, up] }) {
  const values = all.map(one => one.values);
  const most = Math.max(
    ...values.flat().map(([real, other]) => Math.max(Math.abs(real + 1), Math.abs(other))),
  );
  const reach = Math.max(1, 1.2 * across, 1.2 * up, 1.05 * most);
  const width = WIDTH - PLANE;
  const wide = (reach * (width - 82)) / (HEIGHT - 54); // the same scale on the two axes
  const plane = axes([-1 - wide, -1 + wide], [-reach, reach], {
    width,
    height: HEIGHT,
    across: it`parte reale`,
    up: it`parte immaginaria`,
  });
  const dots = list => list.map(([real, other]) => `M${plane.x(real)} ${plane.y(other)}h0`).join('');
  const calm = svg('path', { class: 'mode' });
  const wild = svg('path', { class: 'mode wild' });
  const told = svg('text', { class: 'note name', x: RING.x, y: HEIGHT - 28, 'text-anchor': 'middle' });
  const node = svg(
    'svg',
    {
      class: 'plot webs',
      viewBox: `0 0 ${WIDTH} ${HEIGHT}`,
      role: 'img',
      'aria-label': it`Una comunità di ${size} specie e gli autovalori di tutte le comunità`,
    },
    ring({ size, all }),
    told,
    svg(
      'g',
      { transform: `translate(${PLANE} 0)` },
      plane.node,
      svg('path', { class: 'zero', d: `M${plane.x(0)} ${plane.top}V${plane.bottom}` }),
      svg('ellipse', {
        class: 'edge',
        cx: plane.x(-1),
        cy: plane.y(0),
        rx: plane.x(-1 + across) - plane.x(-1),
        ry: plane.y(0) - plane.y(up),
      }),
      calm,
      wild,
    ),
  );
  const at = count => {
    const here = values.slice(0, count).flat();
    calm.setAttribute('d', dots(here.filter(([real]) => real < 0)));
    wild.setAttribute('d', dots(here.filter(([real]) => real >= 0)));
    const steady = all.slice(0, count).filter(one => one.steady).length;
    told.textContent = it`stabili: ${whole(steady)} su ${whole(count)}`;
  };
  return { node, at };
}
const legend = ({ all: [{ links }] }) =>
  el(
    'ul',
    { class: 'legend webs' },
    links.some(([, , hunt]) => hunt) && el('li', { class: 'hunt' }, it`una specie si nutre dell’altra`),
    links.some(([, , hunt]) => !hunt) && el('li', { class: 'tie' }, it`due effetti indipendenti`),
    el('li', { class: 'mode' }, it`autovalori`),
  );
/** All of the communities, for a page that does not move. */
export function atEnd(value) {
  const { node, at } = drawing(value);
  at(value.all.length);
  return el('figure', { class: 'chart' }, node, legend(value));
}
export const isWebs = value => value instanceof Webs;

export function webs(step, work) {
  const last = lastOf(work, step.item, isWebs);
  if (!last) return nothing(it`Nessuna comunità è ancora stata formata.`);
  const { node, at } = drawing(last.value);
  return {
    node: el('figure', { class: 'chart' }, node, legend(last.value)),
    update: share => at(Math.max(1, Math.round(share * last.value.all.length))),
  };
}
