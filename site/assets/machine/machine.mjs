// A program at work: its sliders, its instructions one after the other, the drawing of the step, the values that it
// shows. The chapters have one for each experiment; the forge has one beside the editor.
import { button, el, still, tabs } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { compile } from '../system/compile.mjs';
import { smooth } from '../figures/engine/space.mjs';
import { Strings } from '../system/values.mjs';
import { run, summary } from '../system/run.mjs';
import { archipelago, isArchipelago } from './archipelago.mjs';
import { curve } from './curve.mjs';
import { flocks, isFlocks } from './flocks.mjs';
import { garden, isGarden } from './garden.mjs';
import { isLamps, lamps } from './lamps.mjs';
import { isNetwork, map } from './map.mjs';
import { isService, office } from './office.mjs';
import { isSearch, needles } from './needles.mjs';
import { phase } from './phase.mjs';
import { isRace, race } from './race.mjs';
import { repertoire } from './repertoire.mjs';
import { table } from './results.mjs';
import { ring } from './ring.mjs';
import { START, stepsOf } from './steps.mjs';
import { isRoll, roll } from './roll.mjs';
import { story } from './story.mjs';
import { chain, sliders } from './strip.mjs';
import { time } from './time.mjs';
import { isWebs, webs } from './webs.mjs';
import { isWorlds, worlds } from './worlds.mjs';

const VIEWS = {
  strings: { name: it`Stringhe`, draw: repertoire },
  map: { name: it`Rete`, draw: map },
  office: { name: it`Ufficio`, draw: office },
  race: { name: it`Corsa`, draw: race },
  needles: { name: it`Unità`, draw: needles },
  lamps: { name: it`Lampade`, draw: lamps },
  worlds: { name: it`Pianeti`, draw: worlds },
  garden: { name: it`Reticolo`, draw: garden },
  flocks: { name: it`Branchi`, draw: flocks },
  archipelago: { name: it`Isolotti`, draw: archipelago },
  webs: { name: it`Comunità`, draw: webs },
  roll: { name: it`Specie`, draw: roll },
  time: { name: it`Tempo`, draw: time },
  phase: { name: it`Fasi`, draw: phase },
  loop: { name: it`Anello`, draw: ring },
  curve: { name: it`Curva`, draw: null },
};
const MOVE = 700; // milliseconds of one movement, when the view does not say otherwise
const REST = 1700; // pause between two steps, to read the sentence
const TIMES = 30; // samples of a repetition
let made = 0;

export class Machine {
  /** line(n): tells the editor which line is at work, null for none. */
  constructor({ line = () => {} } = {}) {
    Object.assign(this, { line, program: null, result: null, watching: false, frame: 0, timer: 0, turn: 0 });
    this.stop = () => {};
    this.steps = [];
    this.at = 0;
    const id = `machine-${++made}`;
    this.sliders = el('div', { class: 'sliders' });
    this.chain = el('div', { class: 'chain-place' });
    this.panel = el('div', { class: 'view', id: id + '-panel', role: 'tabpanel', tabindex: '0' });
    this.tabs = Object.entries(VIEWS).map(([view, { name }]) =>
      button(name, null, { role: 'tab', id: `${id}-${view}`, 'aria-controls': id + '-panel', hidden: true }),
    );
    this.list = el('div', { role: 'tablist', 'aria-label': it`Viste` }, this.tabs);
    tabs(this.list, tab => this.open(tab.slice(id.length + 1)));
    this.id = id;
    this.watch = button('', () => (this.watching ? this.pause() : this.play()), { class: 'primary' });
    this.back = button(it`Indietro`, () => this.go(this.at - 1, false));
    this.next = button(it`Passo`, () => this.go(this.at >= this.steps.length ? 1 : this.at + 1, true));
    this.say = el('p', { class: 'status', role: 'status' });
    this.outcome = el('div', { class: 'outcome' });
    this.again = button(it`Un altro campione`, () => this.sample());
    this.many = button(it`${TIMES} ripetizioni`, () => this.repeat());
    this.seeds = el('span', { class: 'aside' });
    this.commands = el('div', { class: 'tools' }, this.watch, this.back, this.next);
    this.chance = el('div', { class: 'tools' }, this.again, this.many, this.seeds);
    this.node = el(
      'div',
      { class: 'machine' },
      this.sliders,
      this.chain,
      this.commands,
      this.say,
      el('div', { class: 'tabs' }, this.list),
      this.panel,
      this.outcome,
      this.chance,
    );
  }
  /** Reads a program and runs it to the end. An error of the program is thrown. */
  load(text, view = null) {
    this.halt();
    this.program = this.result = null;
    const program = compile(text);
    const result = run(program);
    Object.assign(this, { program, result, params: new Map(), seed: program.seed, repeated: null });
    this.steps = stepsOf(program, result);
    this.at = this.steps.length;
    this.sliders.replaceChildren(...sliders(program, (name, value) => this.change(name, value)));
    const { node, mark } = chain(this.steps, at => this.go(at, true));
    this.mark = mark;
    this.chain.replaceChildren(node);
    this.chance.hidden = !program.chance;
    const moving = result.names.length > 0;
    const some = kind => [...result.values.values(), ...result.drawn.map(({ value }) => value)].some(kind);
    const params = program.items.some(item => item.kind === 'param');
    const useful = {
      strings: some(value => value instanceof Strings),
      map: some(isNetwork),
      office: some(isService),
      race: some(isRace),
      needles: some(isSearch),
      lamps: some(isLamps),
      worlds: some(isWorlds),
      garden: some(isGarden),
      flocks: some(isFlocks),
      archipelago: some(isArchipelago),
      webs: some(isWebs),
      roll: some(isRoll),
      time: moving,
      phase: moving && !program.delayed, // with a delay the velocity is not a function of the present values
      loop: moving,
      curve: params && result.shown.length > 0,
    };
    Object.keys(VIEWS).forEach((name, i) => (this.tabs[i].hidden = !useful[name]));
    const open = Object.keys(VIEWS).filter(name => useful[name]);
    this.list.hidden = open.length < 2;
    this.view = null;
    if (open.length) this.choose(open.includes(view) ? view : open[0]);
    else this.show(false);
  }
  /** Opens a view by its name, as when its tab is pressed. */
  choose(view) {
    this.tabs[Object.keys(VIEWS).indexOf(view)].click();
  }
  /** Whether there is a result to show; a text with an error has none. */
  ready() {
    return Boolean(this.program) && (Boolean(this.result) || this.execute());
  }
  execute() {
    try {
      this.result = run(this.program, { params: this.params, seed: this.seed });
      this.repeated = null;
      return true;
    } catch (error) {
      if (error.name !== 'ProgramError') throw error;
      this.result = null;
      this.fail(error);
      return false;
    }
  }
  /** An error in words, in the place of the sentence of the step. */
  tell({ message, hint, line }) {
    this.say.textContent = [it`Riga ${line}.`, message, hint].filter(Boolean).join(' ');
    this.say.dataset.error = 'true';
  }
  fail(error) {
    this.refresh();
    this.tell(error);
    this.panel.replaceChildren();
    this.outcome.replaceChildren();
  }
  /** Says something while there is no program. */
  wait(text) {
    this.refresh();
    this.say.textContent = text;
  }
  change(name, value) {
    this.params.set(name, value);
    cancelAnimationFrame(this.turn);
    this.turn = requestAnimationFrame(() => {
      this.pause();
      if (this.program && this.execute()) this.show(false);
    });
  }
  sample() {
    this.pause();
    this.seed++;
    if (this.execute()) this.show(false);
  }
  /** Many samples, one at a time, so that the page never stops. */
  repeat() {
    this.pause();
    if (!this.ready()) return;
    const { program, params, seed } = this;
    const all = [];
    const next = () => {
      try {
        all.push(run(program, { params, seed: seed + all.length }).shown);
      } catch (error) {
        if (error.name !== 'ProgramError') throw error;
        this.tell(error); // the result of the first sample stays where it is
        return;
      }
      if (all.length < TIMES) {
        this.timer = setTimeout(next, 0);
        return;
      }
      this.repeated = summary(all);
      this.at = this.steps.length;
      this.show(false);
    };
    this.say.textContent = it`Calcolo in corso.`;
    this.timer = setTimeout(next, 0);
  }
  open(view) {
    this.view = view;
    this.panel.setAttribute('aria-labelledby', `${this.id}-${view}`);
    if (view === 'curve') this.pause();
    if (this.result) this.show(false);
  }
  /** Goes to a step: 0 is before the first instruction. */
  go(at, moving) {
    this.pause();
    if (!this.ready()) return;
    if (this.view === 'curve') this.leaveCurve();
    this.at = Math.max(0, Math.min(this.steps.length, at));
    this.show(moving);
  }
  leaveCurve() {
    const other = Object.keys(VIEWS).find((name, i) => name !== 'curve' && !this.tabs[i].hidden);
    if (other) this.choose(other);
  }
  play() {
    if (!this.ready()) return;
    if (this.view === 'curve') this.leaveCurve();
    if (this.at >= this.steps.length) this.at = 0;
    this.watching = true;
    const next = () => {
      // A machine that has left the page stops.
      if (!this.watching || !this.node.isConnected) return;
      if (this.at >= this.steps.length) {
        this.pause();
        return;
      }
      this.at++;
      this.timer = setTimeout(next, this.show(true) + REST);
    };
    this.show(false);
    this.timer = setTimeout(next, 600);
  }
  halt() {
    this.watching = false;
    clearTimeout(this.timer);
    cancelAnimationFrame(this.frame);
    this.stop();
  }
  pause() {
    this.halt();
    this.refresh();
  }
  refresh() {
    this.watch.textContent = this.watching ? it`Pausa` : it`Al rallentatore`;
    this.back.disabled = !this.at;
    for (const control of [this.watch, this.next, this.again, this.many]) control.disabled = !this.program;
    this.next.textContent = this.at >= this.steps.length ? it`Dal primo passo` : it`Passo`;
    this.seeds.textContent = this.program ? it`Campione ${this.seed}` : '';
  }
  /** Draws the current step; «moving» shows the passage from the state before it. Gives the time that it takes. */
  show(moving) {
    cancelAnimationFrame(this.frame);
    this.stop();
    this.refresh();
    const step = this.at ? this.steps[this.at - 1] : START;
    this.mark(this.at);
    this.line(this.at < this.steps.length ? (step.item?.line ?? null) : null);
    delete this.say.dataset.error;
    this.say.textContent = it`Passo ${this.at} di ${this.steps.length}. ` + story(step, this);
    this.results();
    if (!this.view) {
      this.panel.replaceChildren();
      return 0;
    }
    if (this.view === 'curve') {
      this.drawCurve();
      return 0;
    }
    const { node, update, lasts } = VIEWS[this.view].draw(step, this);
    this.panel.replaceChildren(node);
    if (!moving || still()) {
      update(1);
      return 0;
    }
    // A film goes on at the same pace; a movement starts and stops gently.
    const pace = lasts ? share => share : smooth;
    const time = lasts || MOVE;
    const from = performance.now();
    const go = now => {
      const share = Math.min(1, Math.max(0, (now - from) / time));
      update(pace(share));
      if (share < 1) this.frame = requestAnimationFrame(go);
    };
    update(0);
    this.frame = requestAnimationFrame(go);
    return time;
  }
  drawCurve() {
    const names = this.program.items.filter(item => item.kind === 'param').map(({ name }) => name);
    this.along = names.includes(this.along) ? this.along : names[0];
    const host = el('div');
    const pick = names.length > 1 && [
      el('span', {}, it`Al variare di` + ' '),
      names.map(name =>
        button(
          name,
          () => {
            this.along = name;
            this.show(false);
          },
          { class: 'small', 'aria-pressed': String(name === this.along) },
        ),
      ),
    ];
    this.panel.replaceChildren(...(pick ? [el('p', { class: 'tools' }, pick)] : []), host);
    this.stop = curve(host, { ...this, name: this.along });
  }
  results() {
    const rows =
      this.repeated ??
      this.result.shown.map(({ label, value, item }) => ({
        label,
        share: item.share,
        mean: value,
        least: value,
        most: value,
        waiting: this.steps.findIndex(step => step.item === item) >= this.at,
      }));
    const caption = this.repeated ? it`Medie di ${TIMES} campioni` : it`Valori mostrati`;
    this.outcome.replaceChildren(...(rows.length ? [table(rows, caption)] : []));
  }
}
