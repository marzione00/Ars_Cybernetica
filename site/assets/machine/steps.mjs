// The steps of a program: { kind, item, before, frame }. The kind is start, item (an instruction) or time (a stretch
// of the evolution); before and frame say which states of the system the step joins.
import { FRAMES } from '../system/run.mjs';

const STRETCHES = 12; // steps in which the evolution is divided
export const START = { kind: 'start', item: null, before: 0, frame: 0 };

/** First what does not depend on time, then the evolution, then what is shown at its end. */
export function stepsOf({ items }, { names }) {
  const fixed = item =>
    item.kind === 'state' || ((item.kind === 'let' || item.kind === 'show') && !item.moving);
  const step = at => item => ({ kind: 'item', item, before: at, frame: at });
  const size = FRAMES / STRETCHES;
  const time = Array.from({ length: names.length ? STRETCHES : 0 }, (_, i) => ({
    kind: 'time',
    item: null,
    before: i * size,
    frame: (i + 1) * size,
  }));
  return [
    ...items.filter(fixed).map(step(0)),
    ...time,
    ...items.filter(item => item.kind === 'show' && item.moving).map(step(names.length ? FRAMES : 0)),
  ];
}
