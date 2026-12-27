// Who lives on a board: its forms, recognised however they are turned, and counted.
import { FORMS, placed, put } from '../system/forms.mjs';
import { Board } from '../system/life.mjs';

const SIDE = 40; // of the board on which a form is followed for a whole period

/** The turns and the reflections of a point: eight on squares, twelve on hexagons. */
const TURNS = {
  square: ([x, y]) =>
    [
      [x, y],
      [-y, x],
      [-x, -y],
      [y, -x],
    ].flatMap(([a, b]) => [
      [a, b],
      [b, a],
    ]),
  hexagon: ([q, r]) =>
    [0, 1, 2, 3, 4, 5]
      .map(times => {
        let [a, b] = [q, r];
        for (let i = 0; i < times; i++) [a, b] = [-b, a + b];
        return [a, b];
      })
      .flatMap(([a, b]) => [
        [a, b],
        [b, a],
      ]),
};
/** From a column and a row to the coordinates that turn well. */
const straight = {
  square: ([x, y]) => [x, y],
  hexagon: ([x, y]) => [x - (y - (((y % 2) + 2) % 2)) / 2, y],
};
/** The name of a group of points, the same for all its turns: the first in alphabetical order. */
function sign(lattice, points) {
  const turned = points.map(point => TURNS[lattice](straight[lattice](point)));
  const looks = turned[0].map((_, k) => {
    const list = turned.map(all => all[k]);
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
  for (const [name, { period }] of Object.entries(FORMS[lattice])) {
    if (!period || placed(lattice, name).length > 60 || name === 'gun') continue;
    const board = put(new Board(lattice, SIDE), name);
    if (name === 'decathlon') for (let i = 0; i < 9; i++) board.step();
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
    group.length > 60 ? null : (list.get(sign(lattice, together(board, group))) ?? null);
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
