// Themis, the island on which every scene of the story stands: a ground with a rocky coast, the volcano behind it, the
// sea around. The things of a scene lie between 40 and 460 across, between 10 and 150 in depth.
import { circle } from './engine/space.mjs';

const COAST = [
  [4, 60],
  [-6, 24],
  [10, -8],
  [38, -34],
  [70, -62],
  [118, -74],
  [168, -58],
  [204, -26],
  [262, -14],
  [330, -20],
  [398, -10],
  [452, 8],
  [492, 40],
  [506, 84],
  [486, 124],
  [446, 150],
  [392, 170],
  [326, 164],
  [262, 178],
  [198, 166],
  [140, 176],
  [84, 164],
  [40, 140],
  [12, 104],
];
// Shrubs near the coast, and the threads of the mycelium that joins them under the ground.
const SHRUBS = [
  [22, 34],
  [14, 74],
  [34, 118],
  [96, 158],
  [176, 162],
  [252, 168],
  [344, 156],
  [424, 146],
  [470, 116],
  [484, 72],
  [452, 26],
  [300, -6],
];
const THREADS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [1, 3],
  [5, 7],
];
const DEPTH = 26; // how far the sea lies below the ground
const [CX, CY] = [104, -12]; // the volcano
const RINGS = [
  [62, 0],
  [40, 46],
  [15, 98],
];
const SIDES = 14;

/** A corner of the volcano: the rock is uneven, and always in the same way. */
const rock = (ring, k) => {
  const [r, z] = RINGS[ring];
  const angle = (2 * Math.PI * k) / SIDES;
  const rough = 1 + 0.09 * Math.sin(k * 2.3 + ring * 1.7);
  return [
    CX + r * rough * Math.cos(angle),
    CY + r * rough * Math.sin(angle),
    z + 4 * Math.sin(k * 1.9 + ring),
  ];
};

function volcano(scene) {
  // The sides that look towards the reader, from the back to the front.
  const seen = Array.from({ length: SIDES }, (_, k) => k)
    .filter(k => Math.sin((2 * Math.PI * (k + 0.5)) / SIDES + Math.PI / 4) > -0.25)
    .sort((a, b) => rock(0, a)[0] + rock(0, a)[1] - rock(0, b)[0] - rock(0, b)[1]);
  for (const ring of [0, 1])
    for (const k of seen)
      scene.tile([rock(ring, k), rock(ring, k + 1), rock(ring + 1, k + 1), rock(ring + 1, k)], 'rock');
  scene.tile(
    Array.from({ length: SIDES }, (_, k) => rock(2, k)),
    'red',
  );
  for (const [side, tall] of [
    [-5, 46],
    [4, 62],
  ])
    scene.wire(
      Array.from({ length: 20 }, (_, i) => {
        const share = i / 19;
        return [CX + side + 9 * Math.sin(share * 5 + side) * share + share * 20, CY, 100 + share * tall];
      }),
      'axis',
    );
}

function mycelium(scene) {
  for (const [a, b] of THREADS) {
    const [[x0, y0], [x1, y1]] = [SHRUBS[a], SHRUBS[b]];
    const bend = 7 * Math.sin(a * 2.1 + b);
    scene.wire(
      Array.from({ length: 9 }, (_, i) => {
        const share = i / 8;
        const off = bend * Math.sin(Math.PI * share) + 2.4 * Math.sin(share * 14 + a);
        return [x0 + (x1 - x0) * share - off * 0.4, y0 + (y1 - y0) * share + off, 1];
      }),
      'thread',
    );
  }
  for (const [i, [x, y]] of SHRUBS.entries()) {
    // A root that hangs along the rock, for the shrubs of the front.
    if (y > 100)
      scene.wire(
        [
          [x, y, 0],
          [x + 3, y + 8, -8],
          [x - 2, y + 12, -20],
        ],
        'thread',
      );
    scene.ball([x, y, 4], 4 + (i % 3), i % 4 ? 'leaf' : 'leaf bright');
  }
}

/** Draws the island; without the volcano when the scene needs the sky. */
export function island(scene, { smoke = true } = {}) {
  for (const [r, from, to] of [
    [298, 0.06, 0.2],
    [318, 0.26, 0.36],
    [334, 0.1, 0.17],
  ])
    scene.wire(
      circle([250, 60, -DEPTH], r, { from, to }).map(([x, y, z]) => [x, 60 + (y - 60) * 0.52, z]),
      'axis',
    );
  const lower = COAST.map(([x, y]) => [250 + (x - 250) * 1.02, 60 + (y - 60) * 1.06, -DEPTH]);
  const upper = COAST.map(([x, y]) => [x, y, 0]);
  COAST.forEach((_, i) => {
    const next = (i + 1) % COAST.length;
    scene.tile([upper[i], upper[next], lower[next], lower[i]], 'rock');
  });
  scene.tile(upper, 'land');
  mycelium(scene);
  if (smoke) volcano(scene);
}
