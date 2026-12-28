// The game of life (Conway, 1970), on squares and on hexagons: every place looks at those that touch it, and all of them
// change together. On hexagons the rule is that of Bays (2005): a place is born beside two and lasts beside three or five.
// The board closes on itself, so that every place has the same neighbours.

import { Garden } from './values.mjs';

/** The two boards: the steps towards the neighbours, and the rule of each. On hexagons the rows are shifted by a half. */
export const LATTICES = {
  square: {
    near: () => [
      [-1, -1],
      [0, -1],
      [1, -1],
      [-1, 0],
      [1, 0],
      [-1, 1],
      [0, 1],
      [1, 1],
    ],
    rule: { birth: [3], stay: [2, 3] },
  },
  hexagon: {
    near: odd => [
      [odd - 1, -1],
      [odd, -1],
      [-1, 0],
      [1, 0],
      [odd - 1, 1],
      [odd, 1],
    ],
    rule: { birth: [2], stay: [3, 5] },
  },
};
/** The places that touch each place, one after the other. */
function neighbours(lattice, wide, high) {
  const list = [];
  for (let y = 0; y < high; y++)
    for (let x = 0; x < wide; x++)
      for (const [dx, dy] of LATTICES[lattice].near(y % 2))
        list.push(((y + dy + high) % high) * wide + ((x + dx + wide) % wide));
  return Int32Array.from(list);
}
const mask = counts => counts.reduce((sum, count) => sum | (1 << count), 0);

export class Board {
  /** On hexagons the rows must be even in number, or the board would not close. open: 1 for the places that can live, on
   *  an island whose shore stays empty; without it all of them can. */
  constructor(lattice, wide, high = wide, rule = LATTICES[lattice].rule, open = null) {
    Object.assign(this, { lattice, wide, high, open });
    this.room = open ? open.reduce((sum, one) => sum + one, 0) : wide * high;
    this.cells = new Uint8Array(wide * high);
    this.ages = new Uint16Array(wide * high); // for how many generations each place has been alive
    this.near = neighbours(lattice, wide, high);
    this.counts = new Uint8Array(wide * high);
    this.follow(rule);
  }
  follow({ birth, stay }) {
    this.rule = { birth, stay };
    [this.births, this.stays] = [mask(birth), mask(stay)];
  }
  get living() {
    let sum = 0;
    for (const cell of this.cells) sum += cell;
    return sum;
  }
  at = (x, y) => ((y + this.high) % this.high) * this.wide + ((x + this.wide) % this.wide);
  set(place, alive) {
    this.cells[place] = Number(alive);
    this.ages[place] = Number(alive);
  }
  clear() {
    this.cells.fill(0);
    this.ages.fill(0);
  }
  holds = place => !this.open || Boolean(this.open[place]);
  /** Every place alive with the same probability. */
  sow(share, random) {
    for (let i = 0; i < this.cells.length; i++) this.set(i, this.holds(i) && random.share() < share);
  }
  /** Inverts a share of the places. */
  strike(share, random) {
    for (let i = 0; i < this.cells.length; i++)
      if (this.holds(i) && random.share() < share) this.set(i, !this.cells[i]);
  }
  /** One generation. It gives back how many places have changed. */
  step() {
    const { cells, ages, near, counts, births, stays, open } = this;
    const many = near.length / cells.length;
    counts.fill(0);
    for (let i = 0; i < cells.length; i++)
      if (cells[i]) for (let k = i * many; k < (i + 1) * many; k++) counts[near[k]]++;
    let changed = 0;
    for (let i = 0; i < cells.length; i++) {
      const alive = ((cells[i] ? stays : births) >> counts[i]) & (open ? open[i] : 1);
      if (alive !== cells[i]) changed++;
      cells[i] = alive;
      ages[i] = alive ? Math.min(65535, ages[i] + 1) : 0;
    }
    return changed;
  }
  /** A number that tells one state from another. */
  get key() {
    let [a, b] = [0x811c9dc5, 0x1000193];
    for (let i = 0; i < this.cells.length; i++)
      if (this.cells[i]) {
        a = Math.imul(a ^ i, 0x01000193);
        b = Math.imul(b + i, 0x9e3779b1) ^ (b >>> 13);
      }
    return (a >>> 0) * 2097152 + (b >>> 11);
  }
}

/** The states that a board has gone through: it says when one of them returns. Forms that beat together return after the
 *  least common multiple of their periods, so that not only the last state must be remembered. */
export class Past {
  /** most: how many states are remembered; the oldest are forgotten. */
  constructor(most = Infinity) {
    this.most = most;
    this.seen = new Map();
    this.forget();
  }
  forget() {
    this.seen.clear();
    this.entered = this.cycle = this.found = null;
  }
  /** Looks at a board at generation t: from which generation it repeats, and how long the cycle is, if it does. */
  look(board, t) {
    if (this.cycle !== null) return;
    const { key } = board;
    const before = this.seen.get(key);
    // The same generation again: somebody has gone back in time, and the board follows the same way.
    if (before === t) return;
    if (before !== undefined) [this.entered, this.cycle, this.found] = [before, t - before, t];
    else this.seen.set(key, t);
    if (this.seen.size > this.most) this.seen.delete(this.seen.keys().next().value);
  }
}

/** The living places of a board, in the least room. */
function pack({ cells, living }) {
  const places = new Uint16Array(living);
  for (let i = 0, k = 0; i < cells.length; i++) if (cells[i]) places[k++] = i;
  return places;
}

/**
 * The course of a board of n rows, sown at random, for so many generations. In the middle of the course a share «struck»
 * of the places is inverted. See Garden in values.mjs for what it gives.
 */
export function garden({ lattice, n, sown, struck }, generations, random) {
  const board = new Board(lattice, n);
  board.sow(sown, random);
  const frames = [pack(board)];
  const past = new Past();
  past.look(board, 0);
  const half = Math.floor(generations / 2);
  for (let t = 1; t <= generations; t++) {
    board.step();
    if (t === half && struck) {
      board.strike(struck, random);
      past.forget();
    }
    frames.push(pack(board));
    past.look(board, t);
  }
  const { entered, cycle } = past;
  return new Garden({ lattice, n, frames, half: struck ? half : null, cycle, entered });
}
