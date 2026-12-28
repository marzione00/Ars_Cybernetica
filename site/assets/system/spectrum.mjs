// The eigenvalues of a real matrix. A small deviation from the rest of a system is a sum of motions, one for each of
// them: the real part says whether it grows or dies away, the other how fast it swings.
const TINY = 1e-13; // an element that is negligible beside those next to it
const TRIES = 60; // steps for one eigenvalue, at most

const swap = (list, i, j) => ([list[i], list[j]] = [list[j], list[i]]);
/** A matrix with the same eigenvalues and nothing below the line under the diagonal. */
function hessenberg(matrix) {
  const n = matrix.length;
  const a = matrix.map(row => Float64Array.from(row));
  for (let m = 1; m < n - 1; m++) {
    let pivot = m;
    for (let i = m + 1; i < n; i++) if (Math.abs(a[i][m - 1]) > Math.abs(a[pivot][m - 1])) pivot = i;
    if (!a[pivot][m - 1]) continue;
    swap(a, m, pivot);
    for (const row of a) swap(row, m, pivot);
    for (let i = m + 1; i < n; i++) {
      const y = a[i][m - 1] / a[m][m - 1];
      if (!y) continue;
      for (let j = m - 1; j < n; j++) a[i][j] -= y * a[m][j];
      for (const row of a) row[m] += y * row[i];
    }
  }
  return a;
}
/** The square root of a complex number. */
function root(x, y) {
  const size = Math.hypot(x, y);
  const u = Math.sqrt((size + Math.abs(x)) / 2);
  if (!u) return [0, 0];
  return x >= 0 ? [u, y / (2 * u)] : [Math.abs(y) / (2 * u), y < 0 ? -u : u];
}
/** Of the last two by two block, the eigenvalue that is nearer to the last element. */
function shift(re, im, k) {
  const [ar, ai, dr, di] = [re[k - 1][k - 1], im[k - 1][k - 1], re[k][k], im[k][k]];
  const [br, bi, cr, ci] = [re[k - 1][k], im[k - 1][k], re[k][k - 1], im[k][k - 1]];
  const [hr, hi] = [(ar - dr) / 2, (ai - di) / 2];
  const [r, i] = root(hr * hr - hi * hi + br * cr - bi * ci, 2 * hr * hi + br * ci + bi * cr);
  const sign = hr * r + hi * i > 0 ? -1 : 1;
  return [dr + hr + sign * r, di + hi + sign * i];
}
/** One step between two lines: the matrix is divided into a rotation and a triangle, which are multiplied again. */
function step(re, im, from, to, [sr, si]) {
  for (let i = from; i <= to; i++) {
    re[i][i] -= sr;
    im[i][i] -= si;
  }
  const turns = [];
  for (let k = from; k < to; k++) {
    // The rotation that cancels the element under the diagonal.
    const [xr, xi, yr, yi] = [re[k][k], im[k][k], re[k + 1][k], im[k + 1][k]];
    const size = Math.hypot(xr, xi, yr, yi) || 1;
    const turn = [xr / size, xi / size, yr / size, yi / size];
    turns.push(turn);
    const [cr, ci, dr, di] = turn;
    for (let j = k; j <= to; j++) {
      const [pr, pi, qr, qi] = [re[k][j], im[k][j], re[k + 1][j], im[k + 1][j]];
      re[k][j] = cr * pr + ci * pi + dr * qr + di * qi;
      im[k][j] = cr * pi - ci * pr + dr * qi - di * qr;
      re[k + 1][j] = cr * qr - ci * qi - dr * pr + di * pi;
      im[k + 1][j] = cr * qi + ci * qr - dr * pi - di * pr;
    }
  }
  turns.forEach(([cr, ci, dr, di], place) => {
    const k = from + place;
    for (let i = from; i <= Math.min(to, k + 1); i++) {
      const [pr, pi, qr, qi] = [re[i][k], im[i][k], re[i][k + 1], im[i][k + 1]];
      re[i][k] = pr * cr - pi * ci + qr * dr - qi * di;
      im[i][k] = pr * ci + pi * cr + qr * di + qi * dr;
      re[i][k + 1] = qr * cr + qi * ci - pr * dr - pi * di;
      im[i][k + 1] = qi * cr - qr * ci - pi * dr + pr * di;
    }
  });
  for (let i = from; i <= to; i++) {
    re[i][i] += sr;
    im[i][i] += si;
  }
}
/** The eigenvalues, each one as [real part, imaginary part]. */
export function spectrum(matrix) {
  const re = hessenberg(matrix);
  const im = re.map(row => new Float64Array(row.length));
  const size = (i, j) => Math.abs(re[i][j]) + Math.abs(im[i][j]);
  const found = [];
  let [to, tries] = [matrix.length - 1, 0];
  while (to >= 0) {
    let from = to;
    while (from && size(from, from - 1) > TINY * (size(from, from) + size(from - 1, from - 1))) from--;
    if (from === to || tries > TRIES) {
      found.push([re[to][to], im[to][to]]);
      to--;
      tries = 0;
      continue;
    }
    tries++;
    // Now and then another shift, for the few matrices on which the usual one turns in circles.
    step(re, im, from, to, tries % 11 ? shift(re, im, to) : [size(to, to - 1), 0]);
  }
  return found;
}
