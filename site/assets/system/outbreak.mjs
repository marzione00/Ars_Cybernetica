// The course of a card that makes copies of itself, in a network of machines. Three things can happen, each after a time
// that has no memory, with an exponential law:
//   a machine that carries the card passes a copy along one of its links, at the rate «spread»;
//   it is found out and cleaned, at the rate «find», and from then on it refuses the card;
//   once cleaned it has the machine at the other end of a link checked, at the rate «warn»: if that one carries the card
//   it is cleaned in its turn, and the alarm goes on from there (the kill signal of Kephart and White).
import { Outbreak } from './values.mjs';

/** The events to come, the nearest first. */
class Agenda {
  constructor() {
    this.heap = [];
  }
  add(event) {
    const { heap } = this;
    let i = heap.push(event) - 1;
    while (i) {
      const up = (i - 1) >> 1;
      if (heap[up].t <= event.t) break;
      heap[i] = heap[up];
      i = up;
    }
    heap[i] = event;
  }
  next() {
    const { heap } = this;
    const [first] = heap;
    const last = heap.pop();
    if (!heap.length) return first;
    let i = 0;
    for (;;) {
      let down = 2 * i + 1;
      if (down + 1 < heap.length && heap[down + 1].t < heap[down].t) down++;
      if (down >= heap.length || heap[down].t >= last.t) break;
      heap[i] = heap[down];
      i = down;
    }
    heap[i] = last;
    return first;
  }
}
/** «first» machines carry the card at the beginning. The rates are for each day, those of a link for each link. */
export function outbreak(network, first, { spread, find, warn = 0 }, random) {
  const { size, neighbours, shielded } = network;
  const struck = new Array(size).fill(Infinity);
  const cleaned = new Array(size).fill(Infinity);
  const from = new Array(size).fill(-1);
  const agenda = new Agenda();
  let end = 0;
  const after = (t, rate, kind, to, by) => {
    if (rate > 0) agenda.add({ t: t - Math.log(1 - random.share()) / rate, kind, to, by });
  };
  const happens = {
    strike(t, to, by) {
      if (struck[to] < Infinity || shielded.has(to) || cleaned[by] <= t) return;
      struck[to] = t;
      from[to] = by;
      after(t, find, 'clean', to, to);
      for (const next of neighbours[to]) after(t, spread, 'strike', next, to);
    },
    clean(t, to) {
      if (struck[to] === Infinity || cleaned[to] < Infinity) return;
      cleaned[to] = end = t;
      for (const next of neighbours[to]) after(t, warn, 'clean', next, to);
    },
  };
  for (let left = Math.min(first, size - shielded.size); left;) {
    const to = random.below(size);
    if (struck[to] < Infinity || shielded.has(to)) continue;
    happens.strike(0, to, -1);
    left--;
  }
  while (agenda.heap.length) {
    const { t, kind, to, by } = agenda.next();
    happens[kind](t, to, by);
  }
  return new Outbreak(network, { struck, cleaned, from, end });
}
/** How many machines carry the card, one after the other: [day, number], after each change. */
export function carrying({ struck, cleaned }) {
  const changes = [...struck.map(t => [t, 1]), ...cleaned.map(t => [t, -1])].filter(([t]) => t < Infinity);
  let now = 0;
  return changes.sort(([a, x], [b, y]) => a - b || y - x).map(([t, change]) => [t, (now += change)]);
}
