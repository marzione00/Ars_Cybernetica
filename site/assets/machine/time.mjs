// The course of the states in time. The part already covered is drawn in full, the rest is only hinted at.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { mix } from '../figures/engine/space.mjs';
import { FRAMES } from '../system/run.mjs';
import { axes, key, room } from './axes.mjs';

export const nothing = text => ({ node: el('p', { class: 'empty' }, text), update: () => {} });

/** The curves of a result; the drawing of an example has only these. */
export function curves(result, duration, size) {
  const { frames, names } = result;
  const values = frames.flatMap(frame => names.map(name => frame.values.get(name)));
  const plane = axes([0, duration], room(values), { across: it`tempo`, ...size });
  const lines = key(names).map(({ name, hue }) => ({
    name,
    hue,
    points: frames.map(({ t, values: at }) => [plane.x(t), plane.y(at.get(name))]),
  }));
  const path = points => 'M' + points.map(point => point.join(' ')).join('L');
  return { plane, lines, path };
}
export const legend = names =>
  el(
    'ul',
    { class: 'legend' },
    key(names).map(({ name, hue }) => el('li', { class: hue }, name)),
  );

export function time(step, { program, result }) {
  if (!result.names.length)
    return nothing(it`Il programma non contiene stati: i suoi valori non cambiano nel tempo.`);
  const { plane, lines, path } = curves(result, program.duration);
  const done = lines.map(({ hue }) => svg('path', { class: `curve ${hue}` }));
  const heads = lines.map(({ hue }) => svg('circle', { class: `head ${hue}`, r: 4.5 }));
  const cursor = svg('path', { class: 'cursor' });
  const node = el(
    'figure',
    { class: 'chart' },
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `0 0 ${plane.width} ${plane.height}`,
        role: 'img',
        'aria-label': it`Andamento di ${result.names.join(', ')} nel tempo`,
      },
      plane.node,
      lines.map(({ hue, points }) => svg('path', { class: `curve faint ${hue}`, d: path(points) })),
      cursor,
      done,
      heads,
    ),
    legend(result.names),
  );
  const update = share => {
    const to = mix(step.before, step.frame, share);
    const whole = Math.floor(to);
    lines.forEach(({ points }, i) => {
      const next = points[Math.min(FRAMES, whole + 1)];
      const last = points[whole].map((v, k) => mix(v, next[k], to - whole));
      done[i].setAttribute('d', path([...points.slice(0, whole + 1), last]));
      heads[i].setAttribute('cx', last[0]);
      heads[i].setAttribute('cy', last[1]);
      if (!i) cursor.setAttribute('d', `M${last[0]} ${plane.top}V${plane.bottom}`);
    });
  };
  return { node, update };
}
