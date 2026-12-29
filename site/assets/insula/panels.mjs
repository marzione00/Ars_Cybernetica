// The panels of the island: who can be introduced or taken away, the conditions and what can befall it, the experiment
// with its steps.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { percent } from '../common/numbers.mjs';
import { slider } from '../machine/controls.mjs';
import { menu } from '../play/page.mjs';
import { HISTORY } from './history.mjs';
import { SPECIES } from './species.mjs';
import { PEOPLE, STRIKES, amount, kilometres, metres } from './words.mjs';

/** The species: how many there are, and the two commands of each. hold(name), remove(name). */
export class People {
  constructor({ hold, remove }) {
    this.rows = SPECIES.map(name => {
      const { name: called, about } = PEOPLE[name];
      const value = el('span', { class: 'value' });
      const add = button(it`Introduci`, () => hold(name), {
        'aria-pressed': 'false',
        'aria-label': it`Introduci: ${called}`,
      });
      const less = button(it`Togli`, () => remove(name), { 'aria-label': it`Togli: ${called}` });
      const node = el(
        'li',
        { class: `is-${name}` },
        el('b', {}, called),
        value,
        el('small', {}, about),
        el('div', {}, add, less),
      );
      return { name, node, value, add, less };
    });
    this.node = el(
      'ul',
      { class: 'species' },
      this.rows.map(({ node }) => node),
    );
  }
  /** held: the species that is in the hand of the reader; needed: the one that the experiment waits for. */
  show(world, held, needed) {
    for (const { name, node, value, add, less } of this.rows) {
      const now = world.count(name);
      value.textContent = amount(name, now);
      add.setAttribute('aria-pressed', String(held === name));
      less.disabled = !now;
      node.classList.toggle('needed', needed === name || needed === '-' + name);
    }
  }
}

/** The conditions of the island. set(name, value); strike(what). */
export class Climate {
  constructor({ set, strike }) {
    this.fields = {
      rain: slider({
        ...{ label: it`Pioggia in un anno`, min: 0.4, max: 3, step: 0.1, value: 2.6, show: metres },
        change: value => set('rain', value),
      }),
      distance: slider({
        ...{ label: it`Distanza dalla costa`, min: 1, max: 120, step: 1, value: 10, show: kilometres },
        change: value => set('distance', value),
      }),
      hunting: slider({
        ...{ label: it`Prelievo annuo delle capre`, min: 0, max: 0.8, step: 0.05, value: 0 },
        show: value => percent(value, 0),
        change: value => set('hunting', value),
      }),
    };
    this.refuge = el('input', { type: 'checkbox', checked: true });
    this.refuge.addEventListener('change', () => set('refuge', this.refuge.checked));
    this.strikes = Object.entries(STRIKES).map(([what, { name }]) => [
      what,
      button(name, () => strike(what)),
    ]);
    this.node = el(
      'div',
      { class: 'climate' },
      Object.values(this.fields),
      el('label', { class: 'check' }, this.refuge, el('span', {}, it`Rupi inaccessibili ai cani`)),
      el(
        'div',
        { class: 'tools' },
        this.strikes.map(([, node]) => node),
      ),
    );
  }
  show(world, needed) {
    for (const [name, field] of Object.entries(this.fields)) {
      field.write(world[name]);
      field.classList.toggle('needed', needed === name);
    }
    this.refuge.checked = world.refuge;
    this.refuge.parentElement.classList.toggle('needed', needed === 'refuge');
    for (const [what, node] of this.strikes) node.classList.toggle('needed', needed === what);
  }
}

/** The words of the command that a step asks for. */
function callOf(needs) {
  if (needs === '-star') return it`Togli: ${PEOPLE.star.name}`;
  if (needs in STRIKES) return STRIKES[needs].name;
  return needs in PEOPLE ? it`Introduci: ${PEOPLE[needs].name}` : it`Apri «Ambiente»`;
}
/** The steps of the experiment, or what can be done on a free island. */
export class Notebook {
  /** act(needs): what the waiting step asks for; choose(): the list of the experiments; retell(): how this one began; close(): the comparison; again(), another(size):
   *  the same thing on another island; part(): an island is left as a control. */
  constructor(hands) {
    this.hands = hands;
    this.node = el('div', { class: 'notebook' });
    this.size = menu(
      it`Isola`,
      [
        ['large', it`grande`],
        ['small', it`piccola`],
      ],
      size => hands.another(size),
    );
  }
  show({ trial, world, control }) {
    const { choose } = this.hands;
    const experiments = button(it`Esperimenti celebri`, choose);
    this.node.replaceChildren(
      ...(trial ? this.steps(trial) : this.freely(world, control)).filter(Boolean),
      el('div', { class: 'tools' }, experiments),
    );
  }
  steps(trial) {
    const { experiment, notes, reached, step, over } = trial;
    const { title, when, steps } = HISTORY[experiment.name];
    const { act, retell, close, again } = this.hands;
    return [
      el('h2', {}, title),
      el('p', { class: 'when' }, when),
      el(
        'ol',
        { class: 'steps' },
        experiment.steps.map(({ name, needs }, i) => {
          const [asked, found] = steps[name];
          const made = i < step;
          return el(
            'li',
            {
              class: made ? 'made' : i === step ? 'waiting' : null,
              'aria-current': i === step ? 'step' : null,
            },
            el('span', {}, asked),
            i === step && needs && button(callOf(needs), () => act(needs)),
            made && el('small', {}, found(notes, reached[i])),
          );
        }),
      ),
      el(
        'div',
        { class: 'tools' },
        over && button(it`Confronto con l’originale`, close, { class: 'primary' }),
        button(it`Descrizione`, retell),
        button(it`Un’altra isola`, again),
      ),
    ];
  }
  freely(world, control) {
    const { again, part } = this.hands;
    const arrivals = Object.entries(world.first);
    this.size.querySelector('select').value = world.size;
    return [
      el('h2', {}, it`Isola libera`),
      el(
        'p',
        { class: 'about' },
        it`Un’isola di roccia, sulla quale le specie arrivano dalla costa per conto proprio. Capre e cani giungono soltanto se vi sono portati.`,
      ),
      el('div', { class: 'choices' }, this.size),
      el(
        'div',
        { class: 'tools' },
        button(it`Un’altra isola`, again),
        !control && button(it`Separa un’isola di controllo`, part),
      ),
      arrivals.length > 0 && el('h3', {}, it`Prime comparse`),
      arrivals.length > 0 &&
        el(
          'ul',
          { class: 'arrivals' },
          arrivals.map(([name, year]) =>
            el(
              'li',
              { class: `is-${name}` },
              el('b', {}, PEOPLE[name].name),
              el('span', {}, it`anno ${String(year)}`),
            ),
          ),
        ),
    ];
  }
}
