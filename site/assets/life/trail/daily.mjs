// The challenge of the day: a figure to be drawn. From the date everyone draws the same few stones by chance, lets some
// generations pass, and lights the places that are alive then: a beginning that leads there exists, and has to be found
// again. From Monday to Sunday it becomes harder.
import { Board } from '../../system/life.mjs';
import { covered, disc, straight } from '../../system/forms.mjs';
import { generator } from '../../system/random.mjs';
import { recall, remember } from '../../common/memory.mjs';
import { clearing } from '../clearing.mjs';
import { better } from './referee.mjs';
import { bestOf, sound } from './progress.mjs';

const ROOM = 8;
/** From Monday: how many stones have been drawn, within how many steps, and how many generations have passed. */
const WEEK = [
  { stones: 3, near: 1, after: 1 },
  { stones: 4, near: 2, after: 1 },
  { stones: 4, near: 2, after: 2 },
  { stones: 5, near: 2, after: 2 },
  { stones: 5, near: 2, after: 3 },
  { stones: 6, near: 2, after: 3 },
  { stones: 6, near: 3, after: 4 },
];
const LARGEST = 16; // living places of a figure to be drawn
const KEPT = 'giorni';
const REMEMBERED = 400; // days
const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** A day as year, month and day, on the calendar of the reader. */
export const dayOf = date =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(v => String(v).padStart(2, '0')).join('-');
/** How many days have passed until a day, from one that was a Thursday. */
const count = day => Date.parse(day + 'T00:00:00Z') / 864e5;

/** The challenge of a day: a task like the others, with the marks of the beginning from which it was drawn. */
export function taskOf(day) {
  const since = count(day);
  const { stones, near, after } = WEEK[(((since + 3) % 7) + 7) % 7];
  const lattice = since % 2 ? 'square' : 'hexagon';
  const random = generator(since);
  const { wide, high, middle, open } = clearing(lattice, ROOM);
  const board = new Board(lattice, wide, high, undefined, open);
  const here = straight(lattice, [middle % wide, Math.floor(middle / wide)]);
  for (;;) {
    const places = disc(near, lattice);
    const drawn = Array.from(
      { length: stones },
      () => places.splice(Math.floor(random.share() * places.length), 1)[0],
    );
    board.clear();
    for (const place of covered(board, drawn, middle)) board.set(place, true);
    const lived = board.cells.slice();
    let [least, most] = [stones, stones];
    for (let t = 0; t < after; t++) {
      board.step();
      board.cells.forEach((alive, i) => (lived[i] |= alive));
      [least, most] = [Math.min(least, board.living), Math.max(most, board.living)];
    }
    // Neither a figure that could be laid as it is, nor one that says too little or too much.
    if (least < 3 || board.living <= stones || most > LARGEST) continue;
    const lit = [...board.cells.keys()]
      .filter(i => board.cells[i])
      .map(i => straight(lattice, [i % wide, Math.floor(i / wide)]))
      .map(([a, b]) => [a - here[0], b - here[1]]);
    const space = lived.reduce((sum, one) => sum + one, 0);
    return {
      task: { id: day, lattice, room: ROOM, stones, lit: [lit], goal: { drawn: true } },
      marks: [stones, after, space],
    };
  }
}

/** The days on which the reader has succeeded, with the best marks. */
export function days() {
  const kept = recall(KEPT) ?? {};
  const known = Object.keys(kept).filter(day => DAY.test(day) && count(day) > 0);
  return new Map(
    known
      .sort()
      .slice(-REMEMBERED)
      .map(day => [day, sound(kept[day])]),
  );
}
/** Writes down an answer to the challenge of a day. */
export function keepDay(task, marks) {
  const all = days();
  const best = bestOf(task, all.get(task.id), marks);
  all.set(task.id, best);
  remember(KEPT, Object.fromEntries(all));
  return best;
}
/** How many days in a row, up to this one or to the one before it. */
export function streak(day) {
  const known = new Set([...days().keys()].map(count));
  let at = count(day);
  if (!known.has(at)) at -= 1;
  let many = 0;
  while (known.has(at - many)) many++;
  return many;
}
/** Whether an answer is better than the beginning from which the challenge was drawn, in one of its measures at least. */
export const surpasses = (task, marks, others) => marks.some((mark, i) => better(task, i, mark, others[i]));
