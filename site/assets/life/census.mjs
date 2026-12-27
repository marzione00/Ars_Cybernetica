// Who lives on a board: its forms, recognised however they are turned, and counted.
import { FORMS, mirrored, placed, put, straight, turned } from '../system/forms.mjs';
import { Board } from '../system/life.mjs';

const SIDE = 40; // of the board on which a form is followed for a whole period
const LARGEST = 60; // living places: a larger group is not looked up among the forms

/** Every turn and every reflection of a point: eight on squares, twelve on hexagons. */
function looksOf(lattice, point) {
  const list = [];
  let now = point;
  for (let i = 0; i < (lattice === 'hexagon' ? 6 : 4); i++) {
    list.push(now, mirrored(now));
    now = turned(lattice, now);
  }
  return list;
}
/** The name of a group of points, the same for all its turns: the first in alphabetical order. */
function sign(lattice, points) {
  const all = points.map(point => looksOf(lattice, straight(lattice, point)));
  const looks = all[0].map((_, k) => {
    const list = all.map(one => one[k]);
    const [a, b] = [0, 1].map(axis => Math.min(...list.map(point => point[axis])));
    return list
      .map(([x, y]) => `${x - a},${y - b}`)
      .sort()
      .join(' ');
  });
  return looks.sort()[0];
}
const known = new Map();
/** Every look of the forms that last, with the name of each. */
function looks(lattice) {
  if (known.has(lattice)) return known.get(lattice);
  const list = new Map();
  for (const [name, { period, late = 0 }] of Object.entries(FORMS[lattice])) {
    // The gun does not stay: what it emits would fill the board.
    if (!period || placed(lattice, name).length > LARGEST || name === 'gun') continue;
    const board = put(new Board(lattice, SIDE), name);
    for (let i = 0; i < late; i++) board.step();
    for (let i = 0; i < period; i++) {
      list.set(sign(lattice, livingOf(board)), name);
      board.step();
    }
  }
  known.set(lattice, list);
  return list;
}
const livingOf = ({ cells, wide }) =>
  [...cells.keys()].filter(i => cells[i]).map(i => [i % wide, Math.floor(i / wide)]);

/** The groups of living places among those given; far: two places belong together also when they share a neighbour. */
function groups(board, among, far) {
  const many = board.near.length / board.cells.length;
  const around = i => [...board.near.subarray(i * many, (i + 1) * many)];
  const left = new Set(among);
  const found = [];
  for (const first of among) {
    if (!left.delete(first)) continue;
    const group = [first];
    for (const one of group)
      for (const next of far ? around(one).flatMap(i => [i, ...around(i)]) : around(one))
        if (left.delete(next)) group.push(next);
    found.push(group);
  }
  return found;
}
/** A group that crosses the border is brought together: its points are counted from the first of them. */
function together({ wide, high }, group) {
  const [x0, y0] = [group[0] % wide, Math.floor(group[0] / wide)];
  const near = (value, from, size) => {
    const step = (((value - from) % size) + size) % size;
    return from + (step > size / 2 ? step - size : step);
  };
  return group.map(i => [near(i % wide, x0, wide), near(Math.floor(i / wide), y0, high)]);
}
/** How many forms of each kind live on a board: [name, count], the commonest first; the name is null for the others. */
export function census(board) {
  const { lattice } = board;
  const list = looks(lattice);
  const count = new Map();
  const nameOf = group =>
    group.length > LARGEST ? null : (list.get(sign(lattice, together(board, group))) ?? null);
  const add = name => count.set(name, (count.get(name) ?? 0) + 1);
  const alive = [...board.cells.keys()].filter(i => board.cells[i]);
  for (const group of groups(board, alive, true)) {
    const name = nameOf(group);
    const parts = name ? [] : groups(board, group, false).map(nameOf);
    // Two forms that stand close to each other are counted one by one, if each of them is known.
    if (parts.length > 1 && parts.every(Boolean)) parts.forEach(add);
    else add(name);
  }
  return [...count].sort(([a, m], [b, n]) => (a === null) - (b === null) || n - m);
}
/** The group to which a living place belongs, as [x, y] points; none beside an empty place. */
export function groupAt(board, place) {
  const many = board.near.length / board.cells.length;
  const around = [place, ...board.near.subarray(place * many, (place + 1) * many)];
  const first = around.find(i => board.cells[i]);
  if (first === undefined) return [];
  const group = new Set([first]);
  const beside = i => board.near.subarray(i * many, (i + 1) * many);
  for (const one of group)
    for (const i of beside(one)) for (const j of [i, ...beside(i)]) if (board.cells[j]) group.add(j);
  return together(board, [...group]);
}
