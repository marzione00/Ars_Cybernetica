// The little geometry of the scenes: vectors as lists of three numbers, matrices of the card, by columns.

export const minus = (a, b) => a.map((v, i) => v - b[i]);
export const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
export const unit = a => {
  const long = Math.hypot(...a) || 1;
  return a.map(v => v / long);
};
export const toward = (from, to) => unit(minus(to, from));

export function times(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) out[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return out;
}
/** What an eye sees that looks at a point. */
export function look(eye, target) {
  const z = toward(target, eye);
  const x = unit(cross([0, 1, 0], z));
  const y = cross(z, x);
  const rows = [x, y, z].map(way => [...way, -dot(way, eye)]);
  return Float32Array.from({ length: 16 }, (_, i) => rows[i % 4]?.[i >> 2] ?? Number(i === 15));
}
/** The lens: angle from the foot to the head of the picture, shape = width / height. */
export function lens(angle, shape, near, far) {
  const f = 1 / Math.tan(angle / 2);
  const depth = near - far;
  return new Float32Array([
    ...[f / shape, 0, 0, 0],
    ...[0, f, 0, 0],
    ...[0, 0, (far + near) / depth, -1],
    ...[0, 0, (2 * far * near) / depth, 0],
  ]);
}
/** The light of a star, whose rays do not spread: a box of a given half width. */
export function box(half, near, far) {
  const depth = near - far;
  return new Float32Array([
    ...[1 / half, 0, 0, 0],
    ...[0, 1 / half, 0, 0],
    ...[0, 0, 2 / depth, 0],
    ...[0, 0, (far + near) / depth, 1],
  ]);
}
/** The inverse of a matrix, by elimination on its rows. */
export function inverse(m) {
  const four = [0, 1, 2, 3];
  const rows = four.map(r => [...four.map(c => m[c * 4 + r]), ...four.map(c => Number(c === r))]);
  for (const i of four) {
    const best = four.slice(i).reduce((a, b) => (Math.abs(rows[b][i]) > Math.abs(rows[a][i]) ? b : a));
    [rows[i], rows[best]] = [rows[best], rows[i]];
    const by = rows[i][i];
    rows[i] = rows[i].map(v => v / by);
    for (const r of four) {
      const share = rows[r][i];
      if (r !== i) rows[r] = rows[r].map((v, k) => v - share * rows[i][k]);
    }
  }
  return Float32Array.from({ length: 16 }, (_, i) => rows[i % 4][4 + (i >> 2)]);
}
/** Where a matrix takes a point; the last number is negative behind the eye. */
export const carried = (m, [x, y, z]) =>
  [0, 1, 2, 3].map(r => m[r] * x + m[4 + r] * y + m[8 + r] * z + m[12 + r]);
