// What the reader has reached, kept by the browser: for each challenge the best marks, each of which may come from an answer
// of its own. What is read is not trusted: only names that exist and numbers that a board can give come back.
import { recall, remember } from '../../common/memory.mjs';
import { better } from './referee.mjs';
import { TASKS } from './regions.mjs';

const KEPT = 'sfide';
const HIGHEST = 1e5;

/** Marks read from the memory: stones, time and space; 0 stands for what is not known. */
export const sound = marks =>
  [0, 1, 2].map(i => (Number.isInteger(marks?.[i]) && marks[i] > 0 && marks[i] < HIGHEST ? marks[i] : 0));

/** The marks of every challenge that has been solved, by its name. */
export function progress() {
  const kept = recall(KEPT);
  // Until version 1.1.0 there was only a list of names.
  const known = Array.isArray(kept) ? Object.fromEntries(kept.map(id => [id, []])) : (kept ?? {});
  return new Map(TASKS.filter(({ id }) => Object.hasOwn(known, id)).map(({ id }) => [id, sound(known[id])]));
}
/** Writes down an answer: of each measure the better one remains. It gives back the marks that are now the best. */
export function achieve(task, marks) {
  const all = progress();
  const best = bestOf(task, all.get(task.id), marks);
  all.set(task.id, best);
  remember(KEPT, Object.fromEntries(all));
  return best;
}
/** The better of two answers, one measure at a time. */
export const bestOf = (task, old, marks) =>
  marks.map((mark, i) => (old?.[i] && !better(task, i, mark, old[i]) ? old[i] : mark));
