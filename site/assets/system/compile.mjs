// From the words of a program to its declarations. The language describes a system in a few lines:
//
//   param "threshold" b = 2 in 0..4;   a constant, with the words and the range of its slider
//   let D = mature(400, S, 8);    a value; when it depends on a state it follows it in time
//   state x = 0.1;                a quantity that changes, with its beginning
//   x' = x * (1 - x) - b * x;     the rate at which it changes
//   run 40;                       the duration
//   seed 3;                       the beginning of the random numbers
//   show "recognised" seen(D, X, 8);
//
// A program is { items, duration, seed, chance }. An expression is { names, work(values, place) }.
import { it } from '../common/i18n.mjs';
import { FUNCTIONS, Strings } from './functions.mjs';
import { ProgramError, words } from './words.mjs';

const RESERVED = new Set(['param', 'let', 'state', 'run', 'seed', 'show', 'in', 't', 'pi']);
export const KEYWORDS = new Set(['param', 'let', 'state', 'run', 'seed', 'show', 'in']);
const MOST_ITEMS = 200;
const MOST_WORDS = 4000;
const DEEP = 60; // expressions one inside the other

const numbers = (values, line) => {
  if (values.some(value => value instanceof Strings))
    throw new ProgramError(it`L’operazione richiede numeri, e riceve un insieme di stringhe.`, line);
  return values;
};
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

class Reader {
  constructor(text) {
    this.words = words(text);
    if (this.words.length > MOST_WORDS)
      this.stop(it`Il programma è troppo lungo.`, '', this.words[MOST_WORDS].line);
    this.at = 0;
    this.known = new Map(); // name → { kind, moving }
    this.items = [];
    this.duration = 0;
    this.seed = 1;
    this.chance = false;
    this.depth = 0;
  }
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
  /** A new name, for a declaration. */
  fresh() {
    const { kind, text } = this.next;
    if (kind !== 'name') this.stop(it`Qui è atteso un nome.`);
    if (RESERVED.has(text) || Object.hasOwn(FUNCTIONS, text))
      this.stop(it`«${text}» è una parola del linguaggio e non può essere un nome.`);
    if (this.known.has(text)) this.stop(it`Il nome «${text}» è già stato usato.`);
    return this.take().text;
  }
  program() {
    while (this.next.kind !== 'end') {
      if (this.items.length >= MOST_ITEMS) this.stop(it`Il programma ha troppe istruzioni.`);
      this.statement();
    }
    this.verify();
    const { items, duration, seed, chance } = this;
    return { items, duration, seed, chance };
  }
  statement() {
    const { text, kind, line } = this.next;
    if (kind === 'name' && Object.hasOwn(STATEMENTS, text)) {
      this.take();
      this[STATEMENTS[text]](line);
    } else if (kind === 'name' && this.words[this.at + 1].text === "'") this.rate(line);
    else
      this.stop(
        it`L’istruzione non è riconosciuta: «${text}».`,
        it`Una riga comincia con param, let, state, run, seed, show, oppure con il nome di uno stato seguito da un apice.`,
      );
    this.expect(';');
  }
  param(line) {
    let meaning = null;
    if (this.next.kind === 'string') meaning = this.take().text.slice(1, -1).trim();
    const name = this.fresh();
    this.expect('=');
    const value = this.number();
    let [least, most] = value > 0 ? [0, 2 * value] : value < 0 ? [2 * value, 0] : [0, 1];
    if (this.is('in')) {
      this.take();
      least = this.number();
      this.expect('..');
      most = this.number();
      if (!(least < most && value >= least && value <= most))
        this.stop(it`Il valore di «${name}» deve trovarsi nel suo intervallo.`, '', line);
    }
    this.known.set(name, { kind: 'param', moving: false });
    this.items.push({ kind: 'param', name, meaning, value, least, most, line });
  }
  number() {
    const sign = this.is('-') ? (this.take(), -1) : 1;
    if (this.next.kind !== 'number') this.stop(it`Qui è atteso un numero.`);
    return sign * Number(this.take().text);
  }
  value(line) {
    const name = this.fresh();
    this.expect('=');
    const expression = this.expression();
    const moving = this.moves(expression, line);
    this.known.set(name, { kind: 'let', moving });
    this.items.push({ kind: 'let', name, expression, moving, line });
  }
  state(line) {
    const name = this.fresh();
    this.expect('=');
    const expression = this.expression();
    if (this.moves(expression, line))
      this.stop(it`L’inizio di uno stato non può dipendere dal tempo.`, '', line);
    this.known.set(name, { kind: 'state', moving: true });
    this.items.push({ kind: 'state', name, expression, line });
  }
  rate(line) {
    const name = this.take().text;
    if (this.known.get(name)?.kind !== 'state')
      this.stop(
        it`«${name}» non è uno stato.`,
        it`Prima si scrive il suo inizio: state ${name} = 0.1;`,
        line,
      );
    this.expect("'");
    this.expect('=');
    if (this.items.some(item => item.kind === 'rate' && item.name === name))
      this.stop(it`La velocità di «${name}» è già stata scritta.`, '', line);
    const expression = this.expression();
    this.moves(expression, line, true);
    this.items.push({ kind: 'rate', name, expression, line });
  }
  time(line) {
    const value = this.number();
    if (!(value > 0 && value <= 1e6)) this.stop(it`La durata deve essere maggiore di zero.`, '', line);
    this.duration = value;
    this.items.push({ kind: 'run', value, line });
  }
  seeding() {
    const value = this.number();
    if (!Number.isInteger(value) || value < 0 || value > 1e9) this.stop(it`Il seme è un numero intero.`);
    this.seed = value;
  }
  show(line) {
    let label = null;
    if (this.next.kind === 'string') label = this.take().text.slice(1, -1).trim();
    const from = this.at;
    const expression = this.expression();
    label ||= this.words
      .slice(from, this.at)
      .map(word => (word.text === ',' ? ', ' : word.text))
      .join('');
    this.items.push({
      kind: 'show',
      label,
      expression,
      share: Boolean(expression.share),
      moving: this.moves(expression, line),
      line,
    });
  }
  /** Whether an expression changes with time; what draws random numbers cannot. */
  moves({ names, random, sets }, line, rate = false) {
    const moving = names.has('t') || [...names].some(name => this.known.get(name)?.moving);
    if ((moving || rate) && (random || sets))
      this.stop(
        it`Il lavoro sulle stringhe non può stare in un’espressione che cambia nel tempo.`,
        it`Si calcola una volta sola, con let, e si usa il suo valore.`,
        line,
      );
    return moving;
  }
  verify() {
    const states = this.items.filter(item => item.kind === 'state');
    for (const { name, line } of states)
      if (!this.items.some(item => item.kind === 'rate' && item.name === name))
        this.stop(it`Manca la velocità di «${name}».`, it`Si scrive ${name}' = … ;`, line);
    if (states.length && !this.duration)
      this.stop(it`Manca la durata.`, it`Si scrive, per esempio, run 40;`, states[0].line);
    if (!this.items.length) this.stop(it`Il programma è vuoto.`);
  }

  // ---- Expressions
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
      this.take();
      return { names: new Set(), random: false, work: () => Number(text) };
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
  call(name, line) {
    const { takes, work, chance = false, share = false, example } = FUNCTIONS[name];
    const texts = takes === 't+';
    this.expect('(');
    const given = [];
    while (!this.is(')')) {
      if (texts) {
        if (this.next.kind !== 'string') this.stop(it`Qui è attesa una stringa fra virgolette.`);
        given.push(this.take().text.slice(1, -1));
      } else given.push(this.deeper(() => this.expression()));
      if (!this.is(')')) this.expect(',');
    }
    this.take();
    if (texts ? !given.length : given.length !== takes.length)
      this.stop(it`La funzione ${name} si usa così: ${example}`, '', line);
    if (chance) this.chance = true;
    if (texts)
      return { names: new Set(), random: false, work: (_, place) => work(given, { ...place, line }) };
    return {
      names: new Set(given.flatMap(one => [...one.names])),
      random: chance || given.some(one => one.random),
      share,
      sets: takes.includes('s') || given.some(one => one.sets),
      work: (values, place) => {
        const args = given.map(one => one.work(values, place));
        args.forEach((value, i) => {
          if ((takes[i] === 's') !== value instanceof Strings)
            throw new ProgramError(it`La funzione ${name} si usa così: ${example}`, line);
        });
        return work(args, { ...place, line });
      },
    };
  }
}
const STATEMENTS = {
  param: 'param',
  let: 'value',
  state: 'state',
  run: 'time',
  seed: 'seeding',
  show: 'show',
};
/** Reads a program; an error is a ProgramError with its line. */
export const compile = text => new Reader(text).program();
