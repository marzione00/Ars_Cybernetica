// The figures that a reader has kept, in this browser. They are read with distrust, as everything that comes from outside.
import { recall, remember } from '../common/memory.mjs';
import { read, written } from '../system/forms.mjs';

const KEPT = 'figure';
const MOST = 24; // figures
const LONGEST = 1200; // characters of a figure

/** The collection: a list of { lattice, code }, the last first. */
export function collection() {
  const list = recall(KEPT);
  return (Array.isArray(list) ? list : [])
    .filter(one => ['hexagon', 'square'].includes(one?.lattice) && typeof one.code === 'string')
    .filter(({ code }) => code.length <= LONGEST && read(code).length > 0)
    .slice(0, MOST);
}
/** Adds a figure, if there is not one that is written in the same way; it gives the collection back. */
export function keep(lattice, points) {
  const [list, code] = [collection(), written(points)];
  if (code.length > LONGEST || list.some(one => one.lattice === lattice && one.code === code)) return list;
  const next = [{ lattice, code }, ...list].slice(0, MOST);
  remember(KEPT, next);
  return next;
}
