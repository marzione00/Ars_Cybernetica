// An islet of the Nereids: a cliff of rock, a ground with some shrubs, and what lives on it.
const CORNERS = 13;

/** The coast at a height: uneven, and always in the same way for the same islet. */
const coast = ([x, y], r, z, seed) =>
  Array.from({ length: CORNERS }, (_, k) => {
    const angle = (2 * Math.PI * k) / CORNERS;
    const rough = 1 + 0.1 * Math.sin(k * 2.3 + seed) + 0.07 * Math.sin(k * 1.1 + 2 * seed);
    return [x + r * rough * Math.cos(angle), y + r * rough * Math.sin(angle), z];
  });
const SHRUBS = [
  [-0.55, -0.2],
  [-0.1, -0.6],
  [0.62, 0.1],
  [0.15, 0.62],
];

/**
 * { top, shrubs }: its ground, which can change its colour, and its plants. h is the height of the cliff; a rock that
 * stands on an islet has its base at the height of the ground.
 */
export function islet(scene, centre, { r, h, seed, base = 0 }) {
  if (!base) {
    // A line of foam around the cliff.
    const foam = coast(centre, r * 1.24, 0, seed);
    scene.wire([...foam, foam[0]], 'axis');
  }
  const [lower, upper] = [coast(centre, r * 1.08, base, seed), coast(centre, r, h, seed)];
  lower.forEach((_, k) => {
    const next = (k + 1) % CORNERS;
    scene.tile([upper[k], upper[next], lower[next], lower[k]], 'rock');
  });
  const top = scene.tile(upper, 'land');
  const shrubs = SHRUBS.map(([dx, dy], k) =>
    scene.ball(
      [centre[0] + dx * r, centre[1] + dy * r, h + 2],
      r / 9 + ((k + seed) % 2),
      k % 2 ? 'leaf' : 'leaf bright',
    ),
  );
  return { top, shrubs };
}
/** The two wings of a side, as they are seen: across and up, in proportion to the butterfly. */
const WINGS = [
  [
    [0, 0],
    [0.45, 1.1],
    [1.25, 1.15],
    [1.05, 0.25],
  ],
  [
    [0, 0],
    [0.95, 0.1],
    [0.8, -0.65],
    [0.25, -0.55],
  ],
];
/** A butterfly with its wings open, above a point. */
export const butterfly = (scene, [x, y, z], size = 6) =>
  [1, -1].flatMap(side =>
    WINGS.map(wing =>
      scene.tile(
        wing.map(([across, up]) => [
          x + side * across * size * 0.6,
          y - side * across * size * 0.6,
          z + up * size,
        ]),
        'amber',
      ),
    ),
  );
/** A goat, seen from its side. */
export function goat(scene, [x, y, z]) {
  scene.box([x, y, z + 3], [9, 4, 4], 'stone');
  scene.box([x + 8, y + 0.5, z + 6], [4, 3, 3.4], 'stone');
}
/** A dog, seen from its side: lower than a goat, with its tail in the air. */
export function dog(scene, [x, y, z]) {
  scene.box([x - 2.5, y + 1, z + 5], [2.5, 1.2, 3.5], 'amber');
  scene.box([x, y, z + 2.5], [11, 3, 3], 'amber');
  scene.box([x + 10, y, z + 5], [4.5, 3, 3], 'amber');
}
/** Shearwaters in flight. */
export const birds = (scene, places) =>
  places.map(([x, y, z]) =>
    scene.wire(
      [
        [x - 6, y + 6, z + 3],
        [x - 2, y + 2, z + 5],
        [x, y, z],
        [x + 2, y - 2, z + 5],
        [x + 6, y - 6, z + 3],
      ],
      'curve blue',
    ),
  );
