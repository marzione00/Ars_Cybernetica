// The path of the challenges, from what stays to what counts. Each of them says what is found on the pavement, what the
// reader has in the hand and what must happen; whether it has happened is decided here, without the page.
import { census } from './census.mjs';

/** A glider of the pavement that goes up and to the right, in the hand or already on its way. */
const GLIDER = 'glider';
const TOWARDS = [
  [9, -9],
  [10, -9],
  [9, -10],
  [10, -10],
  [11, -10],
  [10, -11],
];
/**
 * lattice; stones: how many the reader may lay one by one; hand: the form that can be laid instead, and once; given: what
 * is already there, { form or points, at, turns }; goal: what must happen; lit: the places that a figure must reach;
 * solved: an answer, with which the tests check that the challenge can be won, { stones } or { at, turns }.
 * Places are told in the coordinates that turn, from the middle of the pavement.
 */
export const PATH = [
  { id: 'block', lattice: 'square', stones: 4, goal: { cycle: 1 }, solved: { stones: '0,0 1,0 0,1 1,1' } },
  { id: 'pair', lattice: 'hexagon', stones: 2, goal: { cycle: 2 }, solved: { stones: '0,0 1,0' } },
  { id: 'top', lattice: 'hexagon', stones: 3, goal: { cycle: 4 }, solved: { stones: '0,0 0,3 1,1' } },
  {
    id: 'ring',
    lattice: 'hexagon',
    stones: 6,
    goal: { cycle: 3 },
    solved: { stones: '1,0 0,1 -1,1 -1,0 0,-1 1,-1' },
  },
  {
    id: 'twelve',
    lattice: 'hexagon',
    stones: 5,
    goal: { cycle: 12 },
    solved: { stones: '0,1 0,3 1,0 2,-2 3,-1' },
  },
  {
    id: 'long',
    lattice: 'hexagon',
    stones: 4,
    goal: { lasts: 17 },
    solved: { stones: '-3,0 -3,1 -1,2 0,1' },
  },
  {
    id: 'five',
    lattice: 'square',
    stones: 5,
    goal: { lasts: 200 },
    solved: { stones: '1,0 2,0 0,1 1,1 1,2' },
  },
  {
    id: 'missing',
    lattice: 'hexagon',
    stones: 1,
    given: [{ points: '2,-3 0,-2 3,-2 -1,0 2,0 0,1 -3,2 1,2 -2,3', at: [0, 0] }],
    goal: { journey: true },
    solved: { stones: '-2,-1' },
  },
  {
    id: 'aim',
    lattice: 'hexagon',
    hand: GLIDER,
    lit: { at: [0, 0], far: 16 },
    goal: { reach: true },
    solved: { at: [-16, 16], turns: 0 },
  },
  {
    id: 'vanish',
    lattice: 'hexagon',
    hand: GLIDER,
    given: [{ form: GLIDER, at: [0, 0], turns: 0 }],
    goal: { empty: true },
    solved: { at: [10, -12], turns: 3 },
  },
  {
    id: 'one-pair',
    lattice: 'hexagon',
    hand: GLIDER,
    given: [{ form: GLIDER, at: [0, 0], turns: 0 }],
    goal: { left: ['pair', 1] },
    solved: { at: [13, -13], turns: 3 },
  },
  {
    id: 'gate',
    lattice: 'hexagon',
    hand: GLIDER,
    given: [{ form: GLIDER, at: [0, 0], turns: 0 }],
    lit: TOWARDS,
    goal: { gate: true },
    solved: { at: [0, -12], turns: 1 },
  },
];
const PATIENCE = 600; // generations after which a challenge that nothing decides is lost
export const pointsOf = text => text.split(' ').map(pair => pair.split(',').map(Number));

/** How many steps there are between two places of the pavement, in the coordinates that turn. */
export const steps = ([a, b], [c, d]) => (Math.abs(c - a) + Math.abs(d - b) + Math.abs(c - a + d - b)) / 2;

/** Whether something is alive in one of the lit places. */
const reached = (board, lit) => lit.some(place => board.cells[place]);
const JUDGES = {
  cycle: (wanted, { cycle, living }) => (cycle === null ? null : living > 0 && cycle === wanted),
  journey: (_, { journey, cycle }) => (journey ? true : cycle === null ? null : false),
  empty: (_, { living, cycle }) => (living === 0 ? true : cycle === null ? null : false),
  reach: (_, { board, cycle }, { lit }) => (reached(board, lit) ? true : cycle === null ? null : false),
  left: ([form, many], { board, cycle }) => {
    if (cycle === null) return null;
    const [first, ...others] = census(board);
    return Boolean(first) && !others.length && first[0] === form && first[1] === many;
  },
  // The glider that is already there must not pass; that it passes alone is known, and the page shows it.
  gate: (_, { board, living, cycle }, { lit }) =>
    reached(board, lit) ? false : living === 0 ? true : cycle === null ? null : false,
  lasts: (wanted, { settled, cycle, t }) => (t >= wanted ? true : cycle === null ? null : settled >= wanted),
};
/** Whether a challenge is won, lost, or still open (null). course: that of the board; lit: the places of the board. */
export function judge({ goal }, course, lit = []) {
  const [[name, wanted]] = Object.entries(goal);
  if (course.t === 0 && name !== 'cycle') return null;
  return JUDGES[name](wanted, course, { lit }) ?? (course.t < PATIENCE ? null : false);
}
