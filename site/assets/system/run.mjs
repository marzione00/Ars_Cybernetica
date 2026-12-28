// The execution of a program: the values that do not depend on time, then the course of the states.
import { it } from '../common/i18n.mjs';
import { Budget, COST, WORK } from './budget.mjs';
import { HIGHEST } from './expressions.mjs';
import { generator } from './random.mjs';
import { ProgramError } from './words.mjs';

export const FRAMES = 240; // the states that are kept
const FINE = 20; // steps of calculation between two of them
const SLOPES = 4; // rates worked out in a step

/** Where an expression is worked out when nothing is drawn or recorded: a point that a drawing looks at. */
export const ASIDE = { random: null, tests: [], drawn: [], item: null, spend: () => {} };

/** The rates of the states in a point: values holds the parameters, the constants and the states. */
export function rates(program, values, place) {
  for (const item of program.items)
    if (item.kind === 'let' && item.moving) values.set(item.name, item.expression.work(values, place));
  return program.items.filter(item => item.kind === 'rate').map(item => item.expression.work(values, place));
}
const finite = (value, line, name) => {
  if (typeof value === 'object' || Number.isFinite(value)) return value;
  throw new ProgramError(it`Il calcolo di «${name}» non dà un numero finito.`, line);
};

/** What each instruction does before the time begins; those that are missing here speak of the time. */
const FIXED = {
  param: ({ name, value }, { values, params }) => values.set(name, params.get(name) ?? value),
  let: ({ name, expression, line }, { values, place }) =>
    values.set(name, finite(expression.work(values, place), line, name)),
  state({ name, expression, line }, { values, place }) {
    const value = expression.work(values, place);
    if (typeof value === 'object') throw new ProgramError(it`Uno stato è un numero.`, line);
    values.set(name, finite(value, line, name));
  },
  show: (item, { values, place, shown }) => shown.set(item, amount(item, values, place)),
};
/**
 * Runs a program. «params» is a Map with other values for the parameters, «seed» gives other random numbers, «budget»
 * is the work allowed. The result is { values, names, tests, drawn, shown, frames }: values holds what does not change
 * with time, names the states, tests the comparisons between strings, drawn the networks and the outbreaks; a frame is { t, values } with the states and what
 * depends on them.
 */
export function run(program, { params = new Map(), seed = program.seed, budget = new Budget() } = {}) {
  const place = {
    random: generator(seed),
    tests: [],
    drawn: [],
    item: null,
    spend: (work, line) => budget.spend(work, line),
  };
  const values = new Map([['t', 0]]);
  const shown = new Map();
  for (const item of program.items) {
    if (item.moving) continue;
    place.item = item;
    FIXED[item.kind]?.(item, { values, place, params, shown });
  }
  const names = program.items.filter(item => item.kind === 'state').map(item => item.name);
  const frames = names.length ? course(program, values, names, place) : [];
  const last = frames.at(-1)?.values ?? values;
  const list = program.items.filter(item => item.kind === 'show');
  for (const item of list) if (item.moving) shown.set(item, amount(item, last, place));
  return {
    values,
    names,
    tests: place.tests,
    drawn: place.drawn,
    shown: list.map(item => ({ label: item.label, value: shown.get(item), item })),
    frames,
  };
}
/** What is shown is a number: of a set, a network or an outbreak, its amount. */
function amount(item, values, place) {
  const value = item.expression.work(values, place);
  return typeof value === 'object' ? value.amount : finite(value, item.line, item.label);
}
/** What each state has been at every step of length h: past() looks between one step and the next, mean() at them all. */
function memory(names, first, h) {
  const made = first.map(value => [value]);
  const between = (course, t) => {
    const at = Math.min(Math.max(0, t / h), course.length - 1);
    const i = Math.min(Math.floor(at), course.length - 2);
    return i < 0 ? course[0] : course[i] + (at - i) * (course[i + 1] - course[i]);
  };
  const of = name => made[names.indexOf(name)];
  return {
    keep: x => made.forEach((course, k) => course.push(x[k])),
    past: (name, t) => between(of(name), t),
    mean(name, since) {
      const course = of(name);
      const from = Math.min(course.length - 2, Math.max(0, Math.round(since / h)));
      let sum = (course[from] + course.at(-1)) / 2;
      for (let i = from + 1; i < course.length - 1; i++) sum += course[i];
      return sum / (course.length - 1 - from);
    },
  };
}
/** The fourth-order Runge–Kutta method, with a fixed step. */
function course(program, start, names, place) {
  const moving = program.items.filter(item => item.kind === 'rate' || (item.kind === 'let' && item.moving));
  const size = moving.reduce((sum, { expression }) => sum + expression.size, 0);
  place.spend(FRAMES * FINE * SLOPES * size * COST.word, moving.at(-1).line);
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
  place.memory = memory(names, x, h);
  const followed = moving.filter(item => item.kind === 'let');
  const keep = t => {
    slope(t, x);
    for (const { name, line } of followed) finite(values.get(name), line, name);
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
      place.memory.keep(x);
    }
    const wrong = x.findIndex(value => !Number.isFinite(value) || Math.abs(value) > HIGHEST);
    if (wrong >= 0) {
      const { line } = program.items.find(item => item.kind === 'rate' && item.name === names[wrong]);
      throw new ProgramError(it`Lo stato «${names[wrong]}» cresce oltre ogni limite.`, line);
    }
    frames.push(keep(((frame + 1) * program.duration) / FRAMES));
  }
  return frames;
}
const REPEATED = 2.5 * WORK; // the work allowed to samples that are worked out together
/** What the program shows with many seeds, one list for each: { label, value, item }. */
export function samples(program, { params, times, seed = program.seed, work = REPEATED }) {
  const budget = new Budget(work);
  return Array.from({ length: times }, (_, i) => run(program, { params, seed: seed + i, budget }).shown);
}
/** Of many samples, for each value that is shown: its mean, its least and its greatest. */
export const summary = all =>
  all[0].map(({ label, item }, k) => {
    const list = all.map(shown => shown[k].value);
    return {
      label,
      share: item.share,
      mean: list.reduce((sum, value) => sum + value, 0) / list.length,
      least: Math.min(...list),
      most: Math.max(...list),
    };
  });
