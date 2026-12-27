// What the views of a course in time share: a drawing, the cursor of the day, the curves below, and the film of the
// days that begins when the instruction that has made the course is reached.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { slider } from './controls.mjs';

const LASTS = 6000; // milliseconds in which a whole course passes

/** The last of the values kept for the drawings, of some kind, up to an instruction; before the first there is none. */
export function lastOf({ program, result }, item, wanted) {
  const order = one => program.items.indexOf(one);
  return result.drawn.findLast(one => wanted(one.value) && order(one.item) <= order(item));
}
/**
 * drawing and curve are { node, at(day) }, legend is a node; a view can do without the last two. «whole» is for a course
 * that goes on by whole days, «made» says that the present instruction has made it; «unit» is the name of what passes,
 * when it is not a day.
 */
export function film(
  { drawing, legend = null, curve = null, end, whole = false, unit = it`giorno`, made },
  work,
) {
  const show = day => {
    const at = whole ? Math.round(day) : day;
    drawing.at(at);
    curve?.at(at);
  };
  const day = slider({
    label: unit,
    min: 0,
    max: end,
    step: whole ? 1 : end / 400 || 1,
    value: end,
    show: v => number(v, whole ? 0 : 1),
    change: v => {
      work.halt?.(); // the hand of the reader comes before the film
      show(v);
    },
  });
  const node = el(
    'figure',
    { class: 'chart' },
    drawing.node,
    legend,
    el('div', { class: 'sliders' }, day),
    curve?.node,
  );
  const update = share => {
    show(share * end);
    day.write(whole ? Math.round(share * end) : share * end);
  };
  // Only the instruction that makes the course shows it from the beginning.
  return { node, update, lasts: made ? LASTS : 0 };
}
