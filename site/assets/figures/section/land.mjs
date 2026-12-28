// The section of the island as it stands, without its loops: the harbour on the left, three terraces, the volcano, what
// lies under the ground.
const SEA = 232;
const GROUND = [
  [78, SEA],
  [96, 206],
  [226, 206],
  [240, 164],
  [306, 162],
  [318, 134],
  [462, 130],
  [486, 96],
  [508, 52],
  [520, 34],
  [540, 34],
  [556, 62],
  [586, 124],
  [622, 190],
  [648, SEA],
];
const ROOT = [
  [640, 262],
  [596, 292],
  [500, 304],
  [380, 296],
  [250, 300],
  [150, 284],
  [96, 256],
];

const wave = (from, to, y) =>
  Array.from({ length: 13 }, (_, i) => [from + ((to - from) * i) / 12, y + (i % 2 ? 3 : 0)]);

function sea(scene) {
  for (const [from, to, y] of [
    [0, 78, SEA],
    [8, 70, SEA + 12],
    [648, 716, SEA + 4],
    [652, 708, SEA + 15],
  ])
    scene.wire(wave(from, to, y), 'axis');
  // The Nereids, the nearest of the islets.
  for (const [x, half, high] of [
    [664, 8, 7],
    [682, 10, 11],
    [699, 6, 5],
  ])
    scene.tile(
      [
        [x - half, SEA + 3],
        [x - half * 0.5, SEA + 3 - high],
        [x + half * 0.4, SEA + 3 - high * 0.9],
        [x + half, SEA + 3],
      ],
      'rock',
    );
  // The mail boat.
  scene.tile(
    [
      [40, 222],
      [80, 222],
      [72, 232],
      [48, 232],
    ],
    'amber',
  );
  scene.wire(
    [
      [58, 222],
      [58, 204],
      [70, 218],
    ],
    'track',
  );
}
function volcano(scene) {
  scene.wire(
    [
      [530, 268],
      [524, 200],
      [532, 120],
      [530, 38],
    ],
    'curve red',
  );
  scene.tile(
    Array.from({ length: 24 }, (_, i) => [
      530 + 62 * Math.cos((Math.PI * i) / 12),
      274 + 15 * Math.sin((Math.PI * i) / 12),
    ]),
    'red',
  );
  // The steam that goes to the engine.
  scene.wire(
    [
      [526, 170],
      [470, 158],
      [446, 130],
    ],
    'curve red dashed',
  );
  for (const [x, lift] of [
    [530, 0],
    [540, 8],
  ])
    scene.wire(
      Array.from({ length: 16 }, (_, i) => [
        x + i * 5 + 5 * Math.sin(i * 0.9),
        30 - lift - 18 * Math.sin((i / 15) * 1.3) + 3 * Math.sin(i),
      ]),
      'axis',
    );
  scene.ring([640, 26], 15, 'amber');
}
/** A greenhouse: a half circle of glass on the ground. */
function dome(scene, [x, y], r, inside) {
  scene.wire(
    Array.from({ length: 21 }, (_, i) => [
      x - r * Math.cos((Math.PI * i) / 20),
      y - r * Math.sin((Math.PI * i) / 20),
    ]).concat([[x - r, y]]),
    'curve blue',
  );
  inside();
}
function greenhouses(scene) {
  dome(scene, [262, 163], 21, () => {
    for (const x of [248, 264]) scene.cell([x, 152], [12, 11], '', 'teal');
  });
  dome(scene, [344, 133], 18, () => {
    for (const [x, colour] of [
      [334, 'teal'],
      [342, 'amber'],
      [350, 'amber'],
    ]) {
      scene.wire(
        [
          [x, 133],
          [x, 126],
        ],
        'track',
      );
      scene.ring([x, 123], 3, colour);
    }
  });
  dome(scene, [384, 132], 18, () => {
    for (const [x, h] of [
      [372, 6],
      [380, 9],
      [389, 7],
    ])
      scene.cell([x, 132 - h], [8, h], '');
  });
}
function works(scene) {
  // The engine: a wheel and its two balls.
  scene.ring([438, 116], 13, 'teal');
  scene.wire(
    [
      [418, 131],
      [418, 100],
    ],
    'track',
  );
  for (const x of [412, 424]) scene.ring([x, 108], 3, 'blue');
  // The kitchens, the offices, the harbour.
  for (const x of [300, 312]) scene.cell([x, 148], [10, 13], '', 'red');
  scene.cell([116, 186], [24, 20], '', 'amber');
  for (const [x, y] of [
    [172, 194],
    [184, 194],
    [196, 194],
  ])
    scene.cell([x, y], [9, 12], '', 'amber');
  // The lamps along the paths.
  scene.dots(
    [
      [272, 178],
      [292, 176],
      [312, 170],
      [332, 172],
      [352, 176],
      [372, 180],
      [390, 176],
    ],
    'amber',
  );
  // The pond.
  scene.tile(
    Array.from({ length: 20 }, (_, i) => [
      212 + 15 * Math.cos((Math.PI * i) / 10),
      207 + 3 * Math.sin((Math.PI * i) / 10),
    ]),
    'blue',
  );
}
/** The pavement of basalt, on the shore under the volcano: columns of different heights, a white stone on some. */
function basalt(scene) {
  const tops = [184, 190, 187, 196, 202, 199, 210, 206, 216];
  tops.forEach((top, i) => {
    const x = 574 + 8 * i;
    scene.cell([x, top], [8, SEA + 2 - top], '');
    if (i % 3 === 1) scene.ring([x + 4, top - 3], 2.5, 'intruder');
  });
}
/** The threads of the mycelium, which branch under the terraces. */
function mycelium(scene) {
  const knots = [
    [134, 214],
    [168, 232],
    [206, 220],
    [240, 238],
    [278, 218],
    [312, 236],
    [346, 214],
    [380, 232],
    [420, 206],
    [452, 228],
  ];
  knots.forEach(([x, y], i) => {
    for (const step of [1, 2]) {
      const next = knots[i + step];
      if (!next) continue;
      scene.wire(
        Array.from({ length: 7 }, (_, k) => [
          x + ((next[0] - x) * k) / 6,
          y + ((next[1] - y) * k) / 6 + 4 * Math.sin(k * 1.6 + i) * (k % 6 ? 1 : 0),
        ]),
        'thread',
      );
    }
    scene.wire(
      [
        [x, y],
        [x + 5, y + 14],
        [x - 3, y + 26],
      ],
      'thread',
    );
  });
  scene.dots(knots, '');
}
export function land(scene) {
  scene.tile([...GROUND, ...ROOT], 'rock');
  scene.wire(GROUND, 'track');
  mycelium(scene);
  sea(scene);
  volcano(scene);
  basalt(scene);
  greenhouses(scene);
  works(scene);
}
