// The challenges of Ludus Vitae: six regions of the island, ten challenges each. They are only data. What a challenge asks
// is judged in referee.mjs, its words are in charge.mjs, and the best answers known are in records.mjs.
//
// A place is told by the two coordinates that turn (see system/forms.mjs), from the middle of the clearing.
//   lattice, room: the board, and how far its shore is from the middle;
//   stones: how many the reader may lay one by one, or hand: the forms that may be laid instead, [name, how many];
//   given: what is already there, { form or points, at, turns }; self: the first of them must come through unharmed;
//   zone: [a, b, far], the reader may lay only so near a place; apart: [a, b, far], only so far from it;
//   lit: groups of places, each of which must be reached; gate: places that nothing may reach;
//   goal: what must happen; cases: what changes from one run to the next, when an answer must hold in more than one.
import { ring } from '../../system/forms.mjs';

/** The part of a shore towards a corner of a square clearing. */
const corner = (far, right, down) => [
  ...Array.from({ length: far + 1 }, (_, i) => [right * far, down * i]),
  ...Array.from({ length: far }, (_, i) => [right * i, down * far]),
];
/** A glider of the pavement on its way up and to the right, and the places through which it goes if nothing stops it. */
const SIGNAL = { form: 'glider', at: [0, 0] };
const EXIT = [
  [9, -9],
  [10, -9],
  [9, -10],
  [10, -10],
  [11, -10],
  [10, -11],
];
/** A lamp beside its way. */
const LAMP = [6, -2];
/** A glider of the squares, which goes down and to the right. */
const runner = (x, y) => ({ form: 'glider', at: [x, y] });
const hexagons = { lattice: 'hexagon' };
const squares = { lattice: 'square' };

const POOLS = [
  { id: 'block', ...squares, room: 8, stones: 4, goal: { cycle: 1 } },
  { id: 'pair', ...hexagons, room: 8, stones: 3, goal: { cycle: 2 } },
  { id: 'top', ...hexagons, room: 9, stones: 4, goal: { cycle: 4 } },
  { id: 'lights', ...squares, room: 10, stones: 6, goal: { left: ['blinker', 4] } },
  { id: 'ring', ...hexagons, room: 9, stones: 6, goal: { cycle: 3 } },
  { id: 'pond', ...squares, room: 9, stones: 6, goal: { left: ['pond', 1] } },
  { id: 'both', ...hexagons, room: 12, stones: 8, goal: { cycle: 6 } },
  { id: 'twelve', ...hexagons, room: 10, stones: 6, goal: { cycle: 12 } },
  { id: 'fifteen', ...squares, room: 13, stones: 10, goal: { cycle: 15 } },
  { id: 'pulsar', ...squares, room: 12, stones: 12, goal: { left: ['pulsar', 1] } },
];
const WOOD = [
  { id: 'long', ...hexagons, room: 12, stones: 5, goal: { lasts: 15 } },
  { id: 'bloom', ...hexagons, room: 12, stones: 7, goal: { crowd: 20 } },
  {
    id: 'branches',
    ...hexagons,
    room: 12,
    stones: 7,
    zone: [0, 0, 3],
    lit: [ring(8)],
    goal: { reach: true },
  },
  { id: 'farm', ...squares, room: 14, stones: 7, goal: { left: ['beehive', 4] } },
  { id: 'five', ...squares, room: 22, stones: 5, goal: { lasts: 200 } },
  { id: 'meadow', ...squares, room: 18, stones: 7, goal: { crowd: 100 } },
  { id: 'fade', ...squares, room: 16, stones: 7, goal: { fades: 30 } },
  { id: 'blaze', ...hexagons, room: 14, stones: 8, goal: { blaze: 30 } },
  { id: 'rose', ...hexagons, room: 12, stones: 12, goal: { cycle: 15 } },
  { id: 'storm', ...hexagons, room: 14, stones: 6, goal: { lasts: 40 } },
];
const SHORE = [
  { id: 'walker', ...squares, room: 10, stones: 6, goal: { alone: ['glider', 1] } },
  {
    id: 'missing',
    ...hexagons,
    room: 12,
    stones: 2,
    given: [{ points: '2,-3 0,-2 3,-2 -1,0 2,0 0,1 -3,2 1,2 -2,3', at: [0, 0] }],
    goal: { alone: ['glider', 1] },
  },
  {
    id: 'aim',
    ...hexagons,
    room: 21,
    hand: [['glider', 1]],
    apart: [0, 0, 16],
    lit: [[[0, 0]]],
    goal: { reach: true },
  },
  {
    id: 'far',
    ...squares,
    room: 15,
    stones: 6,
    zone: [0, 0, 2],
    lit: [ring(12, 'square')],
    goal: { reach: true },
  },
  {
    id: 'launch',
    ...squares,
    room: 10,
    stones: 3,
    given: [{ form: 'block', at: [0, 0] }],
    goal: { alone: ['glider', 1] },
  },
  {
    id: 'race',
    ...squares,
    room: 22,
    hand: [
      ['glider', 1],
      ['spaceship', 1],
    ],
    zone: [-16, 0, 5],
    lit: [Array.from({ length: 9 }, (_, i) => [8, i - 4])],
    goal: { reach: 50 },
  },
  {
    id: 'gap',
    ...hexagons,
    room: 21,
    hand: [['glider', 1]],
    given: [-14, -7, 7, 14].map(q => ({ form: 'triangle', at: [q, 0] })),
    zone: [-6, 12, 6],
    lit: [ring(17).filter(([, r]) => r < -8)],
    goal: { reach: true },
  },
  {
    id: 'crossing',
    ...squares,
    room: 20,
    hand: [['glider', 1]],
    given: [runner(-12, -12)],
    zone: [-12, 12, 5],
    lit: [corner(17, 1, 1), corner(17, 1, -1)],
    goal: { reach: true },
  },
  { id: 'twins', ...squares, room: 12, stones: 8, goal: { alone: ['glider', 2] } },
  { id: 'vessel', ...squares, room: 12, stones: 9, goal: { alone: ['spaceship', 1] } },
];
const LAVA = [
  { id: 'vanish', ...hexagons, room: 20, hand: [['glider', 1]], given: [SIGNAL], goal: { empty: true } },
  {
    id: 'one-pair',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    given: [SIGNAL],
    goal: { left: ['pair', 1] },
  },
  {
    id: 'one-ring',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    given: [SIGNAL],
    goal: { left: ['ring', 1] },
  },
  {
    id: 'one-block',
    ...squares,
    room: 18,
    hand: [['glider', 1]],
    given: [runner(0, 0)],
    gate: ring(16, 'square'),
    goal: { left: ['block', 1] },
  },
  {
    id: 'hives',
    ...squares,
    room: 18,
    hand: [['glider', 1]],
    given: [runner(0, 0)],
    goal: { left: ['beehive', 4] },
  },
  {
    id: 'rebound',
    ...squares,
    room: 20,
    hand: [['glider', 1]],
    given: [runner(0, 0)],
    zone: [0, 0, 12],
    lit: [corner(17, -1, -1)],
    goal: { alone: ['glider', 1], reach: true },
  },
  {
    id: 'triangles',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    given: [SIGNAL],
    goal: { left: ['triangle', 4] },
  },
  { id: 'uproar', ...squares, room: 22, hand: [['glider', 1]], given: [runner(0, 0)], goal: { lasts: 150 } },
  {
    id: 'loaves',
    ...squares,
    room: 18,
    hand: [['glider', 1]],
    given: [runner(0, 0)],
    goal: { left: ['loaf', 1] },
  },
  {
    id: 'three',
    ...squares,
    room: 20,
    hand: [['glider', 1]],
    given: [runner(-5, -5), { form: 'glider', at: [3, -1], turns: 1 }],
    goal: { left: ['pulsar', 1] },
  },
];
const WALLED = [
  {
    id: 'sting',
    ...hexagons,
    room: 9,
    stones: 2,
    given: [{ form: 'ring', at: [0, 0] }],
    goal: { empty: true },
  },
  {
    id: 'foreign',
    ...squares,
    room: 10,
    stones: 3,
    given: [
      { form: 'block', at: [0, 0] },
      { form: 'blinker', at: [4, 1], turns: 1 },
    ],
    self: true,
    goal: { spare: true },
  },
  {
    id: 'shield',
    ...squares,
    room: 16,
    stones: 4,
    given: [{ form: 'block', at: [0, 0] }, runner(-10, -10)],
    self: true,
    zone: [0, 0, 6],
    goal: { safe: true },
  },
  {
    id: 'embers',
    ...squares,
    room: 18,
    hand: [['glider', 1]],
    given: [
      { form: 'block', at: [2, -2] },
      { form: 'blinker', at: [-3, 2], turns: 1 },
    ],
    goal: { empty: true },
  },
  {
    id: 'cure',
    ...hexagons,
    room: 12,
    stones: 3,
    given: [{ points: '1,2 -2,3 -3,1 -1,-2 2,-3 -1,3 -3,2 -2,-1 1,-3 3,-2', at: [0, 0] }],
    goal: { cycle: 15 },
  },
  {
    id: 'stars',
    ...squares,
    room: 12,
    stones: 3,
    given: [{ form: 'pulsar', at: [0, 0] }],
    goal: { empty: true },
  },
  {
    id: 'guard',
    ...hexagons,
    room: 18,
    stones: 3,
    given: [
      { form: 'ring', at: [0, 0] },
      { form: 'glider', at: [-10, 10] },
    ],
    zone: [0, 0, 6],
    goal: { left: ['ring', 1] },
  },
  {
    id: 'quench',
    ...squares,
    room: 20,
    stones: 2,
    given: [
      {
        points:
          '-4,-3 -3,-3 -5,-2 -3,-2 -6,-1 -5,-1 -3,-1 -5,0 -4,0 -3,0 -2,0 -1,0 0,0 -4,1 1,1 -2,2 1,2 -1,3 0,3',
        at: [2, 0],
      },
    ],
    goal: { empty: true },
  },
  {
    id: 'fronts',
    ...squares,
    room: 18,
    hand: [['block', 2]],
    given: [{ form: 'beehive', at: [0, 0] }, runner(-10, -10), { form: 'glider', at: [10, 10], turns: 2 }],
    self: true,
    goal: { safe: true },
  },
  {
    id: 'crown',
    ...hexagons,
    room: 14,
    stones: 2,
    given: [{ form: 'crown', at: [0, 0] }],
    goal: { empty: true },
  },
];
const HOUSES = [
  {
    id: 'eater',
    ...squares,
    room: 18,
    hand: [['hook', 1]],
    given: [runner(-6, -6), runner(-14, -14)],
    gate: corner(17, 1, 1),
    goal: { left: ['hook', 1] },
  },
  {
    id: 'turn',
    ...squares,
    room: 20,
    hand: [['boat', 1]],
    given: [runner(-8, -8)],
    zone: [0, 0, 8],
    lit: [corner(17, 1, -1)],
    goal: { alone: ['glider', 1], reach: true },
  },
  {
    id: 'return',
    ...squares,
    room: 20,
    hand: [['block', 2]],
    given: [runner(-8, -8)],
    zone: [2, 2, 8],
    lit: [corner(17, -1, -1)],
    goal: { alone: ['glider', 1], reach: true },
  },
  {
    id: 'either',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    apart: [10, -10, 10],
    given: [SIGNAL],
    lit: [EXIT],
    goal: { reach: true },
    cases: [{ given: [] }, {}],
  },
  {
    id: 'gate',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    apart: [10, -10, 10],
    given: [SIGNAL],
    gate: EXIT,
    goal: { empty: true },
  },
  {
    id: 'exclusive',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    apart: [10, -10, 10],
    given: [SIGNAL],
    cases: [
      { given: [], lit: [EXIT], goal: { reach: true } },
      { gate: EXIT, goal: { calm: true } },
    ],
  },
  {
    id: 'together',
    ...hexagons,
    room: 20,
    hand: [['glider', 1]],
    apart: [10, -10, 10],
    given: [SIGNAL],
    cases: [
      { given: [], gate: [LAMP], goal: { calm: true } },
      { lit: [[LAMP]], goal: { reach: true } },
    ],
  },
  {
    id: 'memory',
    ...squares,
    room: 20,
    hand: [['block', 1]],
    given: [runner(-4, -4), runner(-13, -13)],
    lit: [corner(17, 1, 1)],
    goal: { alone: ['glider', 1], reach: true },
  },
  {
    id: 'split',
    ...squares,
    room: 20,
    hand: [['boat', 2]],
    given: [runner(-8, -8)],
    zone: [0, 0, 8],
    lit: [corner(17, 1, -1), corner(17, -1, 1)],
    goal: { alone: ['glider', 2], reach: true },
  },
  {
    id: 'cannon',
    ...squares,
    room: 22,
    hand: [['hook', 1]],
    given: [{ form: 'gun', at: [-2, -14] }],
    gate: ring(20, 'square').filter(([, y]) => y > 0),
    goal: { cycle: 30 },
  },
];
/** The regions, in the order in which the reader is invited to visit them. */
export const REGIONS = {
  pools: POOLS,
  wood: WOOD,
  shore: SHORE,
  lava: LAVA,
  walled: WALLED,
  houses: HOUSES,
};
export const TASKS = Object.values(REGIONS).flat();
