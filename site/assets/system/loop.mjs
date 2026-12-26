// The causal diagram of a system, worked out from its equations: who acts on whom, with which sign and how strongly.
// The sign is that of the partial derivative in a point: a link may change sign while the system evolves.
import { ASIDE, rates } from './run.mjs';

/** What takes part in the diagram: the states and the values that follow them in time. */
export const parts = program =>
  program.items
    .filter(item => item.kind === 'state' || (item.kind === 'let' && item.moving))
    .map(({ name, kind }) => ({ name, kind }));

/** The links in a point: { from, to, slope }, for the partial derivatives that are not zero. */
export function links(program, point) {
  const out = [];
  const known = parts(program);
  for (const item of program.items) {
    if (item.kind !== 'rate' && !(item.kind === 'let' && item.moving)) continue;
    for (const { name } of known) {
      if (!item.expression.names.has(name)) continue;
      const x = point.get(name);
      const h = 1e-5 * Math.max(1e-3, Math.abs(x));
      const at = value => item.expression.work(new Map(point).set(name, value), ASIDE);
      const slope = (at(x + h) - at(x - h)) / (2 * h);
      if (Math.abs(slope) > 1e-9) out.push({ from: name, to: item.name, slope });
    }
  }
  return out;
}
/** The loops of the diagram: the names in order, and the sign, the product of those of the links. */
export function loops(list) {
  const names = [...new Set(list.flatMap(({ from, to }) => [from, to]))];
  const found = [];
  const follow = (start, name, path, sign) => {
    for (const { from, to, slope } of list) {
      if (from !== name || names.indexOf(to) < names.indexOf(start)) continue;
      if (to === start) found.push({ path, sign: sign * Math.sign(slope) });
      else if (!path.includes(to)) follow(start, to, [...path, to], sign * Math.sign(slope));
    }
  };
  for (const name of names) follow(name, name, [name], 1);
  return found;
}
/** The equilibria of a system with one state, between two values: where the rate changes sign, and if it is stable. */
export function equilibria(program, point, name, least, most, parts = 400) {
  const rate = value => rates(program, new Map(point).set(name, value), ASIDE)[0];
  const out = [];
  let [x, y] = [least, rate(least)];
  if (y === 0) out.push({ x, stable: rate(least + (most - least) * 1e-6) < 0 });
  for (let i = 1; i <= parts; i++) {
    const next = least + ((most - least) * i) / parts;
    const value = rate(next);
    if (y * value < 0) {
      let [a, b] = [x, next];
      for (let k = 0; k < 60; k++) {
        const middle = (a + b) / 2;
        if (rate(middle) * y > 0) a = middle;
        else b = middle;
      }
      out.push({ x: (a + b) / 2, stable: y > 0 });
    }
    [x, y] = [next, value];
  }
  return out;
}
