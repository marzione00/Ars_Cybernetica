// What a challenge asks, and whether it has happened. The referee follows a board from its beginning, generation after
// generation, and measures the answer of the reader: how many stones, how much time, how many places have ever been alive.
import { covered, mirrored, shape, turned } from '../../system/forms.mjs';
import { census } from '../census.mjs';

const PATIENCE = { hurried: 600, patient: 3000 }; // generations after which what nothing has decided is lost
const LARGEST = 14; // living places of the largest traveller

const pairs = text => text.split(' ').map(pair => pair.split(',').map(Number));
/** The points of something that a challenge lays, in the coordinates that turn. */
export function figure(lattice, { form, points, at = [0, 0], turns = 0, mirrored: reflected = false }) {
  let list = form ? shape(lattice, form) : typeof points === 'string' ? pairs(points) : points;
  if (reflected) list = list.map(mirrored);
  for (let i = 0; i < turns; i++) list = list.map(point => turned(lattice, point));
  return list.map(([a, b]) => [a + at[0], b + at[1]]);
}
/** Whether only so many forms of a kind live on a board. */
function only(board, [name, many]) {
  const [first, ...others] = census(board);
  return Boolean(first) && !others.length && first[0] === name && first[1] === many;
}

/**
 * The goals. Each of them looks at a run and answers true, false, or null as long as it is open. wanted: the measure
 * that the challenge gives; run: what the referee knows, { course, touched, most, self }.
 */
const GOALS = {
  cycle: (wanted, { course }) =>
    course.cycle === null ? null : course.living > 0 && course.cycle === wanted,
  left: (wanted, { course }) => (course.cycle === null ? null : only(course.board, wanted)),
  alone(wanted, { course }) {
    if (course.cycle !== null) return false;
    return (course.living <= LARGEST * wanted[1] && only(course.board, wanted)) || null;
  },
  lasts: (wanted, { course }) => (course.cycle === null ? null : course.settled >= wanted),
  fades: (wanted, { course }) => (course.living ? open(course) : course.t >= wanted),
  blaze: (wanted, { course, most }) => (course.living ? open(course) : most >= wanted),
  crowd: (wanted, { course }) => course.living >= wanted || open(course),
  empty: (_, { course }) => !course.living || open(course),
  calm: (_, { course }) => course.cycle !== null || null,
  /** Every group of lit places must have been reached; wanted: at the latest by this generation, if it is a number. */
  reach(wanted, { course, touched }) {
    if (wanted !== true && course.t > wanted) return false;
    return touched.every(Boolean) || open(course);
  },
  safe: (_, { course, self }) =>
    course.cycle === null ? null : self.every(place => course.board.cells[place]),
  /** Exactly the lit places, and no others. */
  drawn: (_, { course, lit }) =>
    (course.living === lit.length && lit.every(place => course.board.cells[place])) || open(course),
  spare(_, { course, self }) {
    if (course.cycle === null) return null;
    return course.living === self.length && self.every(place => course.board.cells[place]);
  },
};
/** Open as long as the board has not come back to a state of its past. */
const open = ({ cycle }) => (cycle === null ? null : false);

/** What a challenge puts on the board in each of its runs. */
export const runsOf = ({ cases = [{}], ...task }) => cases.map(one => ({ ...task, ...one }));
/** Whether the time of an answer is worth more when it is longer. */
const endures = ({ goal }) => Boolean(goal && ('lasts' in goal || 'fades' in goal));

/** The measures of an answer, in the order of its marks. */
export const MEASURES = ['stones', 'time', 'space'];
/** Whether a mark, that of the i-th measure, is better than another. */
export const better = (task, i, mark, other) =>
  MEASURES[i] === 'time' && endures(task) ? mark > other : mark < other;
/** Whether the i-th measure can change from an answer to another: with a single figure in the hand the stones cannot. */
export const counts = ({ hand }, i) =>
  MEASURES[i] !== 'stones' || !hand || hand.reduce((sum, [, many]) => sum + many, 0) > 1;

export class Referee {
  constructor(task) {
    this.runs = runsOf(task);
    this.again();
  }
  /** From the first run. */
  again() {
    Object.assign(this, { at: 0, time: 0, space: 0 });
  }
  get run() {
    return this.runs[this.at];
  }
  /** What a run finds on a board, around its middle: the places of what is given, lit, forbidden, spared. */
  ground(board, middle, run = this.run) {
    const { lattice, given = [], lit = [], gate = [], self } = run;
    const on = points => covered(board, points, middle);
    const laid = given.map(one => on(figure(lattice, one)));
    return { given: laid.flat(), lit: lit.map(on), gate: on(gate), self: self ? laid[0] : [] };
  }
  /** Begins to look at a board, on which everything has been laid. */
  begin(course, places) {
    Object.assign(this, { course, places, most: 0, touched: places.lit.map(() => false) });
    this.lived = new Uint8Array(course.board.cells.length);
    this.wide = 0;
    this.count();
  }
  count() {
    const { cells } = this.course.board;
    for (let i = 0; i < cells.length; i++)
      if (cells[i] && !this.lived[i]) {
        this.lived[i] = 1;
        this.wide += 1;
      }
    this.most = Math.max(this.most, this.course.living);
  }
  /** After a generation: true if the run has succeeded, false if it has failed, null as long as it is open. */
  look() {
    const { course, places, run } = this;
    const reached = list => list.some(place => course.board.cells[place]);
    this.count();
    if (reached(places.gate)) return false;
    places.lit.forEach((group, i) => (this.touched[i] ||= reached(group)));
    const { self, lit } = places;
    const seen = { course, touched: this.touched, most: this.most, self, lit: lit.flat() };
    const answers = Object.entries(run.goal).map(([name, wanted]) => GOALS[name](wanted, seen));
    if (answers.includes(false)) return false;
    if (answers.includes(null))
      return course.t < PATIENCE[endures(run) ? 'patient' : 'hurried'] ? null : false;
    this.time += 'lasts' in run.goal ? course.settled : course.t;
    this.space += this.wide;
    return true;
  }
  /** The marks of an answer that has succeeded in every run. */
  marks(stones) {
    return [stones, this.time, this.space];
  }
  /** Goes to the next run; false if there are no others. */
  next() {
    if (this.at === this.runs.length - 1) return false;
    this.at += 1;
    return true;
  }
}
