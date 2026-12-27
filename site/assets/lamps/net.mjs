// What can be known of a network of lamps by following it: where a state leads, which patterns it can settle into, what
// becomes of an error.
import { generator } from '../system/random.mjs';
import { lamps, network, next } from '../system/lamps.mjs';

const LONGEST = 3000; // strokes after which a return is no longer awaited
const PATIENCE = 400; // the same, when many evenings are followed
export const WHOLE = 10; // up to so many lamps every state can be followed

/**
 * A nested rule (Kauffman and others, 2003): the lamps watched are asked in turn, and the first that is in a certain
 * state decides the answer.
 */
export function nested(K, random) {
  const asked = Array.from({ length: K }, () => [random.below(2), random.below(2)]);
  const otherwise = random.below(2);
  return Uint8Array.from({ length: 2 ** K }, (_, state) => {
    const found = asked.find(([value], i) => ((state >> (K - 1 - i)) & 1) === value);
    return found ? found[1] : otherwise;
  });
}
export function weave({ n, K, lit, kind }, seed) {
  const random = generator(seed);
  const net = network({ n, K: Math.min(K, n), lit }, random);
  if (kind === 'nested') net.rules = net.rules.map(() => nested(Math.min(K, n), random));
  return net;
}
export const evening = (n, random) => Uint8Array.from({ length: n }, () => random.below(2));
const key = state => String.fromCharCode(...state);

/** The states from one until the first that returns; entered: where the cycle begins, null if none has returned. */
export function follow(net, state, most = LONGEST) {
  const seen = new Map();
  const states = [];
  for (let now = state; states.length <= most; now = next(now, net)) {
    const name = key(now);
    if (seen.has(name)) return { states, entered: seen.get(name) };
    seen.set(name, states.length);
    states.push(now);
  }
  return { states, entered: null };
}
/** The name of a ring of states, whichever of them is the first. */
export const nameOf = cycle => cycle.map(key).sort()[0];
/** Which lamps never change any more, once the pattern repeats; null if it does not. */
export function resting({ states, entered }) {
  if (entered === null) return null;
  const cycle = states.slice(entered);
  return cycle[0].map((value, i) => Number(cycle.every(state => state[i] === value)));
}

/** How a rule behaves: it never changes its answer, one lamp alone can decide it, or all must be looked at. */
export function character(rule) {
  if (new Set(rule).size === 1) return 'constant';
  const K = Math.log2(rule.length);
  for (let i = 0; i < K; i++)
    for (const value of [0, 1]) {
      const answers = rule.filter((_, state) => ((state >> (K - 1 - i)) & 1) === value);
      if (new Set(answers).size === 1) return 'settled';
    }
  return 'open';
}

const asNumber = state => state.reduce((sum, bit) => 2 * sum + bit, 0);
export const asState = (number, n) => Uint8Array.from({ length: n }, (_, i) => (number >> (n - 1 - i)) & 1);
/**
 * All the states of a small network: to[s] is the one that follows s; basins: for each cycle its states and how many
 * lead to it; where[s]: the basin of s.
 */
export function map(net) {
  const n = net.rules.length;
  const to = Array.from({ length: 2 ** n }, (_, s) => asNumber(next(asState(s, n), net)));
  const where = new Int32Array(to.length).fill(-1);
  const basins = [];
  for (let s = 0; s < to.length; s++) {
    const path = [];
    const here = new Set();
    let now = s;
    while (where[now] < 0 && !here.has(now)) {
      here.add(now);
      path.push(now);
      now = to[now];
    }
    if (where[now] < 0) {
      const cycle = path.slice(path.indexOf(now));
      basins.push({ cycle, size: 0 });
      for (const one of path) where[one] = basins.length - 1;
    } else for (const one of path) where[one] = where[now];
  }
  for (const basin of where) basins[basin].size += 1;
  const order = basins.map((_, i) => i).sort((a, b) => basins[b].size - basins[a].size);
  const place = order.reduce((all, old, i) => all.set(old, i), new Map());
  return { to, where: where.map(one => place.get(one)), basins: order.map(i => basins[i]) };
}
/** The patterns of a larger network, from so many evenings begun at random: how long, reached how many times. */
export function patterns(net, evenings, random) {
  const found = new Map();
  let lost = 0;
  for (let i = 0; i < evenings; i++) {
    const { states, entered } = follow(net, evening(net.rules.length, random), PATIENCE);
    if (entered === null) {
      lost += 1;
      continue;
    }
    const cycle = states.slice(entered);
    const name = nameOf(cycle);
    const one = found.get(name) ?? { state: cycle[0], long: cycle.length, times: 0 };
    one.times += 1;
    found.set(name, one);
  }
  return { lost, found: [...found.values()].sort((a, b) => b.times - a.times) };
}

/**
 * Many networks of a hundred lamps, one after the other: at each step the share of lamps at rest and that of the errors
 * that have spread, among those tried so far.
 */
export function* crowd({ K, lit }, networks) {
  const sum = { still: 0, spread: 0, done: 0 };
  for (let seed = 1; seed <= networks; seed++) {
    const { rows, twin, half } = lamps({ n: 100, K, lit }, 200, generator(seed * 7919));
    const late = rows.slice(half);
    sum.still += late[0].filter((value, i) => late.every(row => row[i] === value)).length / 100;
    const apart = rows.at(-1).filter((value, i) => value !== twin.at(-1)[i]).length;
    sum.spread += Number(apart > 5);
    sum.done += 1;
    yield { still: sum.still / sum.done, spread: sum.spread / sum.done, done: sum.done };
  }
}
