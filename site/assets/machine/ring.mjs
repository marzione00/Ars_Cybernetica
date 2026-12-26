// The causal diagram: who acts on whom, worked out from the equations in the point that the system has reached.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { links, loops, parts } from '../system/loop.mjs';
import { nothing } from './time.mjs';

const [WIDTH, HEIGHT, R] = [640, 330, 34];
const LISTED = 8;

/** Where each part stands: on an ellipse, from the top. */
const places = list =>
  new Map(
    list.map(({ name }, i) => {
      const angle = -Math.PI / 2 + (2 * Math.PI * i) / list.length;
      const wide = list.length > 1 ? 1 : 0;
      return [name, [WIDTH / 2 + wide * 215 * Math.cos(angle), HEIGHT / 2 + wide * 108 * Math.sin(angle)]];
    }),
  );
/** The curve of a link and the point for its sign; a part that acts on itself has a ring above it. */
function curve(from, to) {
  const [[x0, y0], [x1, y1]] = [from, to];
  if (from === to) {
    const [a, b] = [`${x0 - 16} ${y0 - R + 4}`, `${x0 + 16} ${y0 - R + 4}`];
    return { d: `M${a}C${x0 - 62} ${y0 - 104} ${x0 + 62} ${y0 - 104} ${b}`, sign: [x0, y0 - 86] };
  }
  const length = Math.hypot(x1 - x0, y1 - y0);
  const [u, v] = [(x1 - x0) / length, (y1 - y0) / length];
  const bend = Math.min(46, length * 0.16);
  const middle = [(x0 + x1) / 2 - v * bend * 2, (y0 + y1) / 2 + u * bend * 2];
  const side = ([x, y]) => {
    const far = Math.hypot(middle[0] - x, middle[1] - y);
    return [x + ((middle[0] - x) / far) * (R + 4), y + ((middle[1] - y) / far) * (R + 4)];
  };
  const [a, b] = [side(from), side(to)];
  return {
    d: `M${a.map(Math.round).join(' ')}Q${middle.map(Math.round).join(' ')} ${b.map(Math.round).join(' ')}`,
    sign: [(a[0] + b[0]) / 4 + middle[0] / 2, (a[1] + b[1]) / 4 + middle[1] / 2],
  };
}
const signOf = slope => (slope > 0 ? '+' : '−');

export function ring(step, { program, result }) {
  const list = parts(program);
  if (!list.length) return nothing(it`Il programma non contiene stati: non vi è alcun anello causale.`);
  const { values } = result.frames[step.frame];
  const found = links(program, values);
  const stand = places(list);
  const most = Math.max(...found.map(({ slope }) => Math.abs(slope)), 1e-9);
  const drawn = found.map(({ from, to, slope }) => {
    const { d, sign } = curve(stand.get(from), stand.get(to));
    const width = 1.4 + 3 * Math.sqrt(Math.abs(slope) / most);
    return svg(
      'g',
      { class: slope > 0 ? 'link more' : 'link less' },
      svg('path', {
        d,
        'stroke-width': width.toFixed(1),
        'marker-end': `url(#head-${slope > 0 ? 'more' : 'less'})`,
      }),
      svg('circle', { cx: sign[0], cy: sign[1], r: 11 }),
      svg('text', { x: sign[0], y: sign[1] + 5 }, signOf(slope)),
    );
  });
  const head = name =>
    svg(
      'marker',
      {
        id: 'head-' + name,
        class: name,
        viewBox: '0 0 10 10',
        refX: 8,
        refY: 5,
        markerWidth: 11,
        markerHeight: 11,
        markerUnits: 'userSpaceOnUse',
        orient: 'auto-start-reverse',
      },
      svg('path', { d: 'M0 0L10 5L0 10z' }),
    );
  const node = el(
    'figure',
    { class: 'chart' },
    svg(
      'svg',
      { class: 'ring', viewBox: `0 0 ${WIDTH} ${HEIGHT}`, role: 'img', 'aria-label': it`Diagramma causale` },
      svg('defs', {}, head('more'), head('less')),
      drawn,
      list.map(({ name, kind }) => {
        const [x, y] = stand.get(name);
        return svg(
          'g',
          { class: `part ${kind}` },
          svg('circle', { cx: x, cy: y, r: R }),
          svg('text', { x, y: y - 1 }, name),
          svg('text', { class: 'value', x, y: y + 16 }, number(values.get(name), 2)),
        );
      }),
    ),
    el('ul', { class: 'loops' }, sentences(loops(found))),
  );
  return { node, update: () => {} };
}
function sentences({ found, all }) {
  const say = ({ path, sign }) => {
    const chain = [...path, path[0]].join(' → ');
    return el(
      'li',
      { class: sign > 0 ? 'more' : 'less' },
      sign > 0 ? it`Retroazione positiva: ${chain}` : it`Retroazione negativa: ${chain}`,
    );
  };
  const list = found.slice(0, LISTED).map(say);
  if (!found.length) list.push(el('li', {}, it`In questo punto nessun anello è chiuso.`));
  if (!all) list.push(el('li', {}, it`Gli anelli sono troppi per contarli tutti.`));
  else if (found.length > LISTED) list.push(el('li', {}, it`Altri anelli: ${found.length - LISTED}.`));
  return list;
}
