// The execution of a program: the values that do not depend on time, then the course of the states.
import { it } from '../common/i18n.mjs';
import { Strings } from './functions.mjs';
import { generator } from './random.mjs';
import { ProgramError } from './words.mjs';

export const FRAMES = 240; // the states that are kept
const FINE = 20; // steps of calculation between two of them

const WORK = 1.5e8; // comparisons between strings in one execution

/** Where an expression is worked out when nothing is drawn or recorded: a point that a drawing looks at. */
export const ASIDE = { random: null, tests: [], item: null, line: 1, spend: () => {} };

/** Stops a program that would hold the page for too long. */
function budget() {
  let left = WORK;
  return (amount, line) => {
    left -= amount;
    if (left < 0) throw new ProgramError(it`Il programma richiede troppi confronti fra stringhe.`, line);
  };
}

/** The rates of the states in a point: values holds the parameters, the constants and the states. */
export function rates(program, values, place) {
  for (const item of program.items)
    if (item.kind === 'let' && item.moving) values.set(item.name, item.expression.work(values, place));
  return program.items.filter(item => item.kind === 'rate').map(item => item.expression.work(values, place));
}
const finite = (value, line, name) => {
  if (value instanceof Strings || Number.isFinite(value)) return value;
  throw new ProgramError(it`Il calcolo di «${name}» non dà un numero finito.`, line);
};

/**
 * Runs a program. «params» gives the parameters other values than those that are written, «seed» other random numbers.
 * The result is { values, constants, tests, shown, frames }: values holds what does not change with time; a frame is
 * { t, values } with the states and what depends on them.
 */
export function run(program, { params = {}, seed = program.seed } = {}) {
  const place = { random: generator(seed), tests: [], item: null, line: 1, spend: budget() };
  const values = new Map([['t', 0]]);
  const names = program.items.filter(item => item.kind === 'state').map(item => item.name);
  const shown = new Map();
  for (const item of program.items) {
    place.item = item;
    if (item.kind === 'param') values.set(item.name, params[item.name] ?? item.value);
    if (item.kind === 'let' && !item.moving)
      values.set(item.name, finite(item.expression.work(values, place), item.line, item.name));
    if (item.kind === 'state') {
      const value = item.expression.work(values, place);
      if (value instanceof Strings) throw new ProgramError(it`Uno stato è un numero.`, item.line);
      values.set(item.name, finite(value, item.line, item.name));
    }
    if (item.kind === 'show' && !item.moving) shown.set(item, amount(item, values, place));
  }
  const frames = names.length ? course(program, values, names, place) : [];
  const last = frames.at(-1)?.values ?? values;
  for (const item of program.items)
    if (item.kind === 'show' && item.moving) shown.set(item, amount(item, last, place));
  const list = program.items.filter(item => item.kind === 'show');
  return {
    values,
    names,
    tests: place.tests,
    shown: list.map(item => ({ label: item.label, value: shown.get(item), item })),
    frames,
  };
}
/** What is shown is a number: of a set, how many strings it has. */
function amount(item, values, place) {
  const value = item.expression.work(values, place);
  return value instanceof Strings ? value.items.length : finite(value, item.line, item.label);
}
/** The fourth-order Runge–Kutta method, with a fixed step. */
function course(program, start, names, place) {
  const h = program.duration / (FRAMES * FINE);
  const values = new Map(start);
  const order = program.items.filter(item => item.kind === 'rate').map(item => names.indexOf(item.name));
  const slope = (t, x) => {
    values.set('t', t);
    names.forEach((name, i) => values.set(name, x[i]));
    const out = new Array(names.length);
    rates(program, values, place).forEach((rate, k) => (out[order[k]] = rate));
    return out;
  };
  let x = names.map(name => start.get(name));
  const keep = t => {
    slope(t, x);
    return { t, values: new Map(values) };
  };
  const frames = [keep(0)];
  const add = (a, b, k) => a.map((value, i) => value + b[i] * k);
  for (let frame = 0; frame < FRAMES; frame++) {
    for (let i = 0; i < FINE; i++) {
      const t = (frame * FINE + i) * h;
      const a = slope(t, x);
      const b = slope(t + h / 2, add(x, a, h / 2));
      const c = slope(t + h / 2, add(x, b, h / 2));
      const d = slope(t + h, add(x, c, h));
      x = x.map((value, k) => value + (h / 6) * (a[k] + 2 * b[k] + 2 * c[k] + d[k]));
    }
    const wrong = x.findIndex(value => !Number.isFinite(value) || Math.abs(value) > 1e12);
    if (wrong >= 0) {
      const { line } = program.items.find(item => item.kind === 'rate' && item.name === names[wrong]);
      throw new ProgramError(it`Lo stato «${names[wrong]}» cresce oltre ogni limite.`, line);
    }
    frames.push(keep(((frame + 1) * program.duration) / FRAMES));
  }
  return frames;
}
/** The same program with many seeds: for each value that is shown its mean, its least and its greatest. */
export function repeat(program, { params = {}, times = 30, seed = program.seed } = {}) {
  const all = Array.from({ length: times }, (_, i) => run(program, { params, seed: seed + i }).shown);
  return all[0].map(({ label, item }, k) => {
    const list = all.map(shown => shown[k].value);
    return {
      label,
      share: item.share,
      mean: list.reduce((sum, value) => sum + value, 0) / times,
      least: Math.min(...list),
      most: Math.max(...list),
    };
  });
}
