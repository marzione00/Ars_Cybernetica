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
// A program is { items, duration, seed, chance, delayed }. The expressions are read by expressions.mjs.
import { it } from '../common/i18n.mjs';
import { Expressions, numbers } from './expressions.mjs';
import { FUNCTIONS } from './functions.mjs';

const RESERVED = new Set(['param', 'let', 'state', 'run', 'seed', 'show', 'in', 't', 'pi']);
export const KEYWORDS = new Set(['param', 'let', 'state', 'run', 'seed', 'show', 'in']);
const MOST_ITEMS = 200;
const NARROW = 1e-9; // the least interval of a parameter, as a part of its greatest end

class Reader extends Expressions {
  constructor(text) {
    super(text);
    this.items = [];
    this.duration = 0;
    this.seed = 1;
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
    const { items, duration, seed, chance, delayed } = this;
    return { items, duration, seed, chance, delayed };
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
      if (most - least < NARROW * Math.max(Math.abs(least), Math.abs(most)))
        this.stop(it`L’intervallo di «${name}» è troppo stretto.`, '', line);
    }
    this.known.set(name, { kind: 'param', moving: false });
    this.items.push({ kind: 'param', name, meaning, value, least, most, line });
  }
  value(line) {
    const name = this.fresh();
    this.expect('=');
    const expression = this.measured();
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
    const expression = this.measured();
    this.moves(expression, line, true);
    const work = (values, place) => numbers([expression.work(values, place)], line)[0];
    this.items.push({ kind: 'rate', name, expression: { ...expression, work }, line });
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
    this.showing = true;
    const expression = this.expression();
    this.showing = false;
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
