// The curves below a drawing that goes on in time, with a mark on the moment that it shows.
import { svg } from '../common/dom.mjs';
import { axes } from './axes.mjs';

/**
 * end is the last time, across the name of its unit; curves holds, for each line, its values («shares»), its colour
 * («hue») and, for the first one, the name of the axis («up»); most is the top of the axis, level a value to be marked.
 */
export function course({ end, across, curves, most = 1, level = null }) {
  const plane = axes([0, end], [0, most], { across, up: curves[0].up, height: 190 });
  const cursor = svg('path', { class: 'zero' });
  const node = svg(
    'svg',
    { class: 'plot', viewBox: `0 0 ${plane.width} ${plane.height}`, 'aria-hidden': 'true' },
    plane.node,
    level !== null && svg('path', { class: 'level', d: `M${plane.left} ${plane.y(level)}H${plane.right}` }),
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
