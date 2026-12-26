// The frame shared by the drawings with two axes: a round scale, the grid, the numbers.
import { svg } from '../common/dom.mjs';
import { number } from '../common/numbers.mjs';

const round = value => Math.round(value * 10) / 10;

/** Round marks between two values, about as many as asked. */
function marks(least, most, wanted = 5) {
  const rough = (most - least) / wanted || 1;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map(k => k * power).find(one => one >= rough * 0.999);
  // Their number is known before they are made: with great values and a small step a sum may not advance.
  const first = Math.ceil(least / step - 1e-9);
  const count = Math.min(3 * wanted, Math.floor(most / step + 1e-9) - first + 1);
  return Array.from({ length: Math.max(0, count) }, (_, i) => (first + i) * step);
}
/** The room for some values, with a margin; a constant has room around it. */
export function room(values, margin = 0.06) {
  let [least, most] = [Infinity, -Infinity];
  for (const value of values) {
    if (value < least) least = value;
    if (value > most) most = value;
  }
  if (most - least < 1e-9 * Math.max(1, Math.abs(least), Math.abs(most)))
    return [least - Math.max(0.5, Math.abs(least) / 2), most + Math.max(0.5, Math.abs(most) / 2)];
  const more = (most - least) * margin;
  return [least >= 0 && least < more * 4 ? 0 : least - more, most + more];
}
/** { x, y, node }: the two scales and the drawing of the frame. */
export function axes([x0, x1], [y0, y1], { width = 640, height = 300, across = '', up = '' } = {}) {
  const [left, right, top, bottom] = [58, width - 24, 16, height - 38];
  const x = value => round(left + ((value - x0) / (x1 - x0)) * (right - left));
  const y = value => round(bottom - ((value - y0) / (y1 - y0)) * (bottom - top));
  const digits = span => Math.max(0, Math.min(4, 2 - Math.floor(Math.log10(span))));
  const node = [
    marks(y0, y1).map(v => [
      svg('path', { class: 'grid', d: `M${left} ${y(v)}H${right}` }),
      svg(
        'text',
        { class: 'note', x: left - 8, y: y(v) + 4, 'text-anchor': 'end' },
        number(v, digits(y1 - y0)),
      ),
    ]),
    marks(x0, x1, 6).map(v =>
      svg(
        'text',
        { class: 'note', x: x(v), y: bottom + 18, 'text-anchor': 'middle' },
        number(v, digits(x1 - x0)),
      ),
    ),
    svg('path', { class: 'axis', d: `M${left} ${top}V${bottom}H${right}` }),
    svg('text', { class: 'note name', x: right, y: bottom + 33, 'text-anchor': 'end' }, across),
    svg('text', { class: 'note name', x: left + 6, y: top + 6 }, up),
  ].flat(3);
  return { x, y, left, right, top, bottom, width, height, node };
}
/** The classes of the curves, one for each state. */
const HUES = ['one', 'two', 'three', 'four', 'five', 'six'];
export const key = names => names.map((name, i) => ({ name, hue: HUES[i % HUES.length] }));
