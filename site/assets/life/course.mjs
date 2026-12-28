// The time of a board, which can be followed in both directions: every generation is kept as long as there is room, and
// a change made by hand counts as a state of its own.
import { straight } from '../system/forms.mjs';
import { Past } from '../system/life.mjs';

const ROOM = 6e6; // living places kept in all, two numbers for each
const LONGEST = 2000; // states
const REMEMBERED = 256; // states among which the return is looked for
const WATCHED = 2e5; // places: on a wider board nobody looks for the return
const TRAVELLER = 60; // places of the largest figure whose journey is followed
const STRIDE = 12; // generations after which a figure that travels must have the same look

/** A state, in the least room: the living places and their ages. */
function pack({ cells, ages, living }) {
  const list = new Uint32Array(living * 2);
  for (let i = 0, k = 0; i < cells.length; i++) if (cells[i]) [list[k++], list[k++]] = [i, ages[i]];
  return list;
}

export class Course {
  /** The course of a board begins with what is on it. */
  begin(board) {
    Object.assign(this, { board, t: 0, at: 0, states: [], kept: 0 });
    this.past = new Past(REMEMBERED);
    this.keep();
  }
  get living() {
    return this.states[this.at].living;
  }
  /** After how many generations the board repeats, and since when; null as long as it does not. */
  get cycle() {
    return this.past.cycle !== null && this.t >= this.past.found ? this.past.cycle : null;
  }
  get settled() {
    return this.past.entered;
  }
  keep() {
    const list = pack(this.board);
    this.states.length = this.states.length ? this.at + 1 : 0;
    this.states.push({ t: this.t, living: list.length / 2, list });
    this.kept = this.states.reduce((sum, one) => sum + one.list.length, 0);
    while (this.states.length > 2 && (this.kept > ROOM || this.states.length > LONGEST))
      this.kept -= this.states.shift().list.length;
    this.at = this.states.length - 1;
    if (this.board.cells.length <= WATCHED) this.past.look(this.board, this.t);
  }
  step() {
    this.board.step();
    this.t += 1;
    this.keep();
  }
  /** Something else than the rule has changed the board: what was remembered of its return no longer counts. */
  touched() {
    this.past.forget();
    if (this.states.at(this.at)?.touched) this.at -= 1;
    this.keep();
    this.states[this.at].touched = true;
  }
  /** Goes to one of the states that are kept. What followed is lost only when time starts again, or a hand intervenes; what
   *  is remembered of the return is still true, because from there the board follows the same way. */
  back(at) {
    const { board } = this;
    this.at = Math.max(0, Math.min(this.states.length - 1, at));
    const { t, list } = this.states[this.at];
    board.clear();
    for (let i = 0; i < list.length; i += 2) [board.cells[list[i]], board.ages[list[i]]] = [1, list[i + 1]];
    this.t = t;
  }
  /** The places that the next generation will change. */
  get coming() {
    const { cells, ages } = this.board;
    const [now, years] = [cells.slice(), ages.slice()];
    this.board.step();
    const list = [...cells.keys()].filter(i => cells[i] !== now[i]);
    cells.set(now);
    ages.set(years);
    return list;
  }
  /** How far the whole board has moved without changing its look: { after, by: [a, b] }, or null. */
  get journey() {
    const { states, at, board } = this;
    const now = states[at];
    if (!now.living || now.living > TRAVELLER) return null;
    const points = ({ list }) =>
      Array.from({ length: list.length / 2 }, (_, i) => list[i * 2]).map(i =>
        straight(board.lattice, [i % board.wide, Math.floor(i / board.wide)]),
      );
    const here = points(now);
    for (let after = 1; after <= STRIDE && after <= at; after++) {
      const before = states[at - after];
      if (before.living !== now.living) continue;
      const there = points(before);
      const by = [0, 1].map(k => here[0][k] - there[0][k]);
      if (
        (by[0] || by[1]) &&
        there.every((p, i) => here[i][0] === p[0] + by[0] && here[i][1] === p[1] + by[1])
      )
        return { after, by };
    }
    return null;
  }
}
