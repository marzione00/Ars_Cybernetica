// The expressions of a program, from the words to functions that work them out. An expression is
//   { names, random, sets, share, work(values, place) }
// names: the values that it uses; random: whether it draws random numbers; sets: whether it works on something else than
// numbers; share: whether it is a part of a whole. work receives the values by name and the place of the execution: run.mjs.
import { it } from '../common/i18n.mjs';
import { FUNCTIONS } from './functions.mjs';
import { letterOf } from './values.mjs';
import { ProgramError, words } from './words.mjs';

const MOST_WORDS = 4000;
const DEEP = 60; // expressions one inside the other
export const HIGHEST = 1e12; // the greatest number that a program writes, and that a state reaches

/** The values, if all of them are numbers. */
export const numbers = (values, line) => {
  if (values.some(value => typeof value !== 'number'))
    throw new ProgramError(it`L’operazione richiede numeri, e riceve un altro genere di valore.`, line);
  return values;
};
// The operations with two terms, from the weakest to the strongest; the power is read by itself.
const LEVELS = [
  {
    '<': (a, b) => Number(a < b),
    '>': (a, b) => Number(a > b),
    '<=': (a, b) => Number(a <= b),
    '>=': (a, b) => Number(a >= b),
    '==': (a, b) => Number(a === b),
    '!=': (a, b) => Number(a !== b),
  },
  { '+': (a, b) => a + b, '-': (a, b) => a - b },
  { '*': (a, b) => a * b, '/': (a, b) => a / b },
];

/** Reads the words in order. The declarations are in compile.mjs, which begins from here. */
export class Expressions {
  constructor(text) {
    this.words = words(text);
    if (this.words.length > MOST_WORDS)
      this.stop(it`Il programma è troppo lungo.`, '', this.words[MOST_WORDS].line);
    this.at = 0;
    this.depth = 0;
    this.known = new Map(); // name → { kind, moving }
    this.chance = false; // whether the program draws random numbers
    this.delayed = false; // whether a state depends on what it was some time before
    this.showing = false; // whether the expression is one of those that are shown at the end
  }

  // ---- Words
  get next() {
    return this.words[this.at];
  }
  take() {
    return this.words[this.at++];
  }
  stop(message, hint, line = this.next.line) {
    throw new ProgramError(message, line, hint);
  }
  is(text) {
    return this.next.text === text && this.next.kind !== 'string';
  }
  expect(text) {
    if (!this.is(text)) {
      // A forgotten semicolon belongs to the line before.
      const line = text === ';' && this.at ? this.words[this.at - 1].line : this.next.line;
      this.stop(it`Qui è atteso «${text}».`, '', line);
    }
    return this.take();
  }
  /** The number that comes next, without its sign. */
  amount() {
    const value = Number(this.next.text);
    if (value > HIGHEST) this.stop(it`Il numero è troppo grande.`);
    this.take();
    return value;
  }
  number() {
    const negative = this.is('-');
    if (negative) this.take();
    if (this.next.kind !== 'number') this.stop(it`Qui è atteso un numero.`);
    const value = this.amount();
    return negative ? -value : value;
  }

  // ---- Expressions
  /** An expression with its size in words, which gives the cost of working it out at every instant. */
  measured() {
    const from = this.at;
    const expression = this.expression();
    return { ...expression, size: this.at - from };
  }
  /** One expression inside another, down to a limit: a text without end must not exhaust the memory of the browser. */
  deeper(read) {
    if (++this.depth > DEEP) this.stop(it`L’espressione ha troppi livelli.`);
    const inside = read();
    this.depth--;
    return inside;
  }
  expression(level = 0) {
    if (level === LEVELS.length) return this.sign();
    let left = this.expression(level + 1);
    while (this.next.kind === 'sign' && Object.hasOwn(LEVELS[level], this.next.text)) {
      const { text, line } = this.take();
      left = this.pair(LEVELS[level][text], left, this.expression(level + 1), line);
      if (!level) break;
    }
    return left;
  }
  pair(work, a, b, line) {
    return {
      names: new Set([...a.names, ...b.names]),
      random: a.random || b.random,
      sets: a.sets || b.sets,
      work: (values, place) => work(...numbers([a.work(values, place), b.work(values, place)], line)),
    };
  }
  sign() {
    if (!this.is('-')) return this.power();
    const { line } = this.take();
    const inside = this.deeper(() => this.sign());
    return {
      ...inside,
      share: false,
      work: (values, place) => -numbers([inside.work(values, place)], line)[0],
    };
  }
  power() {
    const base = this.atom();
    if (!this.is('^')) return base;
    const { line } = this.take();
    return this.pair(
      (a, b) => a ** b,
      base,
      this.deeper(() => this.sign()),
      line,
    );
  }
  atom() {
    const { kind, text, line } = this.next;
    if (kind === 'number') {
      const value = this.amount();
      return { names: new Set(), random: false, work: () => value };
    }
    if (this.is('(')) {
      this.take();
      const inside = this.deeper(() => this.expression());
      this.expect(')');
      return inside;
    }
    if (kind !== 'name') this.stop(it`Qui è atteso un valore.`);
    this.take();
    if (text === 'pi') return { names: new Set(), random: false, work: () => Math.PI };
    if (Object.hasOwn(FUNCTIONS, text)) return this.call(text, line);
    if (text !== 't' && !this.known.has(text))
      this.stop(
        it`Il nome «${text}» non è stato dichiarato.`,
        this.is('(') ? it`L’elenco delle funzioni è nella guida.` : '',
        line,
      );
    return { names: new Set([text]), random: false, work: values => values.get(text) };
  }
  /** What stands between the brackets of a function, each one read by «one». */
  list(one) {
    const given = [];
    this.expect('(');
    while (!this.is(')')) {
      given.push(one());
      if (!this.is(')')) this.expect(',');
    }
    this.take();
    return given;
  }
  quoted() {
    if (this.next.kind !== 'string') this.stop(it`Qui è attesa una stringa fra virgolette.`);
    return this.take().text.slice(1, -1);
  }
  /** The value that a state had some time before, or its mean since then: the run keeps the course already made. */
  before(name, line) {
    const past = name === 'past';
    if (!past && !this.showing) this.stop(it`La funzione ${name} si usa soltanto in ${'show'}.`, '', line);
    this.expect('(');
    const { text } = this.next;
    if (this.known.get(text)?.kind !== 'state')
      this.stop(
        it`La funzione ${name} si usa così: ${FUNCTIONS[name].example}`,
        it`Il primo valore è il nome di uno stato.`,
        line,
      );
    this.take();
    if (past) this.delayed = true;
    this.expect(',');
    const delay = this.deeper(() => this.expression());
    this.expect(')');
    if (delay.names.has('t') || [...delay.names].some(name => this.known.get(name)?.moving))
      this.stop(it`Il ritardo non può cambiare nel tempo.`, '', line);
    return {
      names: new Set([text, ...delay.names]),
      random: delay.random,
      sets: delay.sets,
      work(values, place) {
        const [late] = numbers([delay.work(values, place)], line);
        if (!(late >= 0)) throw new ProgramError(it`Il ritardo non può essere negativo.`, line);
        if (!place.memory || !late) return values.get(text);
        return place.memory[name](text, values.get('t') - late);
      },
    };
  }
  call(name, line) {
    if (FUNCTIONS[name].takes === 'xn') return this.before(name, line);
    const { takes, work, chance = false, share = false, example } = FUNCTIONS[name];
    const texts = takes === 't+';
    const given = this.list(() => (texts ? this.quoted() : this.deeper(() => this.expression())));
    if (texts ? !given.length : given.length !== takes.length)
      this.stop(it`La funzione ${name} si usa così: ${example}`, '', line);
    if (chance) this.chance = true;
    if (texts)
      return { names: new Set(), random: false, work: (_, place) => work(given, { ...place, line }) };
    return {
      names: new Set(given.flatMap(one => [...one.names])),
      random: chance || given.some(one => one.random),
      share,
      sets: /[^n]/.test(takes) || given.some(one => one.sets),
      work: (values, place) => {
        const args = given.map(one => one.work(values, place));
        args.forEach((value, i) => {
          if (takes[i] !== letterOf(value))
            throw new ProgramError(it`La funzione ${name} si usa così: ${example}`, line);
        });
        return work(args, { ...place, line });
      },
    };
  }
}
