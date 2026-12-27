// Random Boolean networks (Kauffman, 1969): lamps that are lit or not, each of which follows its own rule on the state
// of K others. At every stroke all of them change together. Who watches whom and every rule are drawn at the beginning,
// and never change afterwards.
import { Lamps } from './values.mjs';

/** The lamps of a network at the next stroke: watched[i] are the lamps that i watches, rules[i] its answers. */
export const next = (now, { watched, rules }) =>
  Uint8Array.from(now, (_, i) => rules[i][watched[i].reduce((sum, j) => 2 * sum + now[j], 0)]);
/** Who watches whom, and what each lamp answers to every state of those that it watches. */
export function network({ n, K, lit }, random) {
  const watched = Array.from({ length: n }, () => {
    const others = new Set();
    while (others.size < K) others.add(random.below(n));
    return [...others];
  });
  const rules = Array.from({ length: n }, () =>
    Uint8Array.from({ length: 2 ** K }, () => Number(random.share() < lit)),
  );
  return { watched, rules };
}
const key = row => String.fromCharCode(...row);

/**
 * The course of n lamps for so many strokes; «lit» is the probability that a rule answers with a lighted lamp. In the
 * middle of the course the same network is followed a second time, with one lamp in the wrong state. See Lamps in
 * values.mjs for what it gives.
 */
export function lamps({ n, K, lit }, strokes, random) {
  const net = network({ n, K, lit }, random);
  const rows = [Uint8Array.from({ length: n }, () => random.below(2))];
  const seen = new Map([[key(rows[0]), 0]]);
  let [cycle, entered] = [null, null];
  for (let t = 1; t <= strokes; t++) {
    const row = next(rows.at(-1), net);
    rows.push(row);
    if (cycle !== null) continue;
    const before = seen.get(key(row));
    if (before === undefined) seen.set(key(row), t);
    else [cycle, entered] = [t - before, before];
  }
  const half = Math.floor(strokes / 2);
  const wrong = random.below(n);
  const twin = [rows[half].map((v, i) => (i === wrong ? 1 - v : v))];
  for (let t = half; t < strokes; t++) twin.push(next(twin.at(-1), net));
  return new Lamps({ rows, twin, half, cycle, entered });
}
