// The hull of the Amphitrite with the sea around it: every scene on board stands on this deck.
export function hull(scene) {
  const border = [
    [0, 40],
    [60, 0],
    [430, 0],
    [500, 80],
    [430, 160],
    [60, 160],
    [0, 120],
  ];
  // The sea and the hull.
  for (const [i, dy] of [186, 206, 226].entries())
    scene.wire(
      [
        [40 + i * 60, dy, -34],
        [330 + i * 50, dy, -34],
      ],
      'axis',
    );
  const side = z => border.map(([x, y]) => [x, y, z]);
  const lower = side(-34);
  const upper = side(0);
  for (const i of [3, 4, 5]) scene.tile([upper[i], upper[i + 1], lower[i + 1], lower[i]], 'board');
  scene.tile(upper, '');
}
