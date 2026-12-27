// A flat figure with two axes: the frame, the marks and the way from a value to its place.
export function plot(scene, { x: [x0, x1, across], y: [y0, y1, up], width = 560, height = 260 }, marks) {
  const at = ([x, y]) => [((x - x0) / (x1 - x0)) * width, height - ((y - y0) / (y1 - y0)) * height];
  scene.wire(
    [
      [0, 0],
      [0, height],
      [width, height],
    ],
    'axis',
  );
  for (const [value, text] of marks.x) scene.text([at([value, y0])[0], height + 21], text, 'quiet');
  for (const [value, text] of marks.y) {
    const [, y] = at([x0, value]);
    if (value !== y0)
      scene.wire(
        [
          [0, y],
          [width, y],
        ],
        'etch',
      );
    scene.text([-12, y + 5], text, 'end quiet');
  }
  scene.text([width, height + 46], across, 'end');
  scene.text([0, -14], up, 'start');
  return at;
}
/** Points along a function, between two values. */
export const along = (from, to, f, parts = 80) =>
  Array.from({ length: parts + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / parts;
    return [x, f(x)];
  });
/** A measured curve: a line, and a ring at each of the values that were measured. */
export const measured = (scene, points, colour) => [
  scene.wire(points, `curve ${colour}`),
  ...points.map(point => scene.ring(point, 5, colour)),
];
/** Shows some lines one after the other, one at each moment of the figure. */
export const inTurn = lines => (k, t) =>
  lines.forEach((line, i) => line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
