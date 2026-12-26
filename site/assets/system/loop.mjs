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
const LONGEST_SEARCH = 20000; // links followed: the loops of a dense diagram are more than can be counted
/**
 * The loops of the diagram: { found, all }. Each one that is found has its names in order and its sign, the product of
 * those of the links; all is false when the search stopped before the end.
 */
export function loops(list) {
  const names = [...new Set(list.flatMap(({ from, to }) => [from, to]))];
  const order = new Map(names.map((name, i) => [name, i]));
  const leaving = new Map(names.map(name => [name, list.filter(({ from }) => from === name)]));
  const found = [];
  let left = LONGEST_SEARCH;
  // A loop is found once, from the first of its names.
  const follow = (start, path, sign) => {
    for (const { to, slope } of leaving.get(path.at(-1))) {
      if (left-- <= 0) return;
      const now = sign * Math.sign(slope);
      if (to === start) found.push({ path, sign: now });
      else if (order.get(to) > order.get(start) && !path.includes(to)) follow(start, [...path, to], now);
    }
  };
  for (const name of names) follow(name, [name], 1);
  return { found, all: left > 0 };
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
