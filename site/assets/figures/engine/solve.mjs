// The course of a system of equations, for the figures: the method of the workshop (fourth order, fixed step) without
// the language. rate(x, t) gives the speeds; the answer is a list of { t, x }.
export function solve(rate, start, { time, steps = 400, fine = 5 }) {
  const h = time / (steps * fine);
  const add = (x, k, by) => x.map((v, i) => v + by * k[i]);
  let x = start;
  const list = [{ t: 0, x }];
  for (let i = 1; i <= steps * fine; i++) {
    const t = (i - 1) * h;
    const a = rate(x, t);
    const b = rate(add(x, a, h / 2), t + h / 2);
    const c = rate(add(x, b, h / 2), t + h / 2);
    const d = rate(add(x, c, h), t + h);
    x = x.map((v, k) => v + (h / 6) * (a[k] + 2 * b[k] + 2 * c[k] + d[k]));
    if (i % fine === 0) list.push({ t: i * h, x });
  }
  return list;
}
