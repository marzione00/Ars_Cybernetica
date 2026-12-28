// The sheets of the scenarios: the one that lists the ages of the island with the seals won in each, the one that opens a
// scenario, with what it asks and how hard it is, and the one that closes it, with the seals, what has happened, and a
// hand that takes the island back through its turns.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { held } from './goals.mjs';
import { HISTORY } from './history.mjs';
import { icon } from './icons.mjs';
import { LEVELS, SCENARIOS, lawOf } from './laws.mjs';
import { sealed } from './meters.mjs';
import { MOST, bestOf, record } from './record.mjs';
import { COLDEST, HOTTEST } from './rules.mjs';
import { chart, ranking } from './story.mjs';
import { GOAL_WORDS, LEVEL_NAMES, epilogue, neighbours, verdict } from './tale.mjs';
import { GAS_NAMES } from './words.mjs';

/** The goals of a scenario; won: those that have been reached, when the match is over. */
const goalList = (law, won) =>
  el(
    'ul',
    { class: 'goals' },
    law.goals.map(([name, ...measures]) => {
      const { label, about } = GOAL_WORDS[name];
      const state = won ? (won.includes(name) ? 'held' : 'missed') : null;
      const told = won && el('span', { class: 'sr-only' }, won.includes(name) ? it`ottenuto` : it`mancato`);
      return el(
        'li',
        { class: state },
        ...[sealed(name), el('b', {}, label), el('span', {}, about(law, ...measures)), told],
      );
    }),
  );

/** A sheet over the island: what it covers waits meanwhile, and Escape leaves it. */
class Sheet {
  constructor(name, returns, label) {
    this.below = [];
    this.node = el('section', {
      ...{ class: `sheet ${name}`, role: 'dialog', 'aria-labelledby': label, hidden: true },
      onkeydown: ({ key }) => key === 'Escape' && this.leave(returns),
    });
  }
  /** below: the parts of the page that the sheet covers. */
  open(below) {
    Object.assign(this, { below });
    for (const part of below) part.inert = true;
    this.node.hidden = false;
    this.node.scrollTop = 0;
  }
  leave(then) {
    for (const part of this.below) part.inert = false;
    this.node.hidden = true;
    then();
  }
}

/** The seals of a scenario as small signs, lit as far as they have been won. */
const lights = many =>
  el(
    'span',
    { class: 'lights', 'aria-hidden': 'true' },
    Array.from({ length: MOST }, (_, i) => el('i', { class: i < many ? 'lit' : null })),
  );
export class Ages extends Sheet {
  /** opens(scenario): the reader looks at one; guided(), free(): prefers a match without a scenario; returns(): goes back. */
  constructor({ opens, guided, free, returns }) {
    super('ages', returns, 'ages');
    this.count = el('p', { class: 'when' });
    this.list = el('ol');
    this.opens = opens;
    this.node.append(
      this.count,
      el('h2', { id: 'ages' }, it`Le età dell’isola`),
      el(
        'p',
        { class: 'about' },
        it`Dieci scenari, dal primo Sole all’ultimo. In ciascuno si governa una specie, e si cercano tre sigilli.`,
      ),
      this.list,
      el(
        'div',
        { class: 'keys' },
        button(it`Partita guidata`, () => this.leave(guided)),
        button(it`Partita libera`, () => this.leave(free)),
      ),
    );
  }
  open(below) {
    const all = record();
    const sums = SCENARIOS.map(name => bestOf(all[name]));
    const sum = sums.reduce((a, { seals }) => a + seals, 0);
    this.count.textContent = it`Sigilli: ${whole(sum)} di ${whole(SCENARIOS.length * MOST)}`;
    this.list.replaceChildren(
      ...SCENARIOS.map((name, i) => {
        const { title, when } = HISTORY[name];
        const { seals, level } = sums[i];
        const told = seals
          ? it`sigilli ${whole(seals)} su ${whole(MOST)}, isola ${LEVEL_NAMES[level]}`
          : it`nessun sigillo`;
        return el(
          'li',
          {},
          el(
            'button',
            { type: 'button', onclick: () => this.leave(() => this.opens(name)) },
            ...[icon(lawOf(name).person, 30), el('b', {}, title), el('small', {}, when), lights(seals)],
            el('span', { class: 'sr-only' }, `. ${told}`),
          ),
        );
      }),
    );
    super.open(below);
  }
}

export class Opening extends Sheet {
  /** begin(scenario, level): the reader begins; ages(): looks at the others; returns(): goes back. */
  constructor({ begin, ages, returns }) {
    super('proem', returns, 'opening');
    Object.assign(this, { begin, ages, level: null });
  }
  /** Prepares the sheet of a scenario. */
  tell(scenario) {
    // Whoever has not won anything yet is offered the easiest island.
    const beginner = Object.values(record()).every(won => !bestOf(won).seals);
    this.level ??= beginner ? 'clement' : 'uncertain';
    const { title, when, story } = HISTORY[scenario];
    const { turns } = lawOf(scenario);
    const [goals, about] = [el('div'), el('p', { class: 'about', role: 'status' })];
    const pick = level => {
      const law = lawOf(scenario, level);
      this.level = level;
      goals.replaceChildren(goalList(law));
      about.textContent = neighbours(law);
    };
    const levels = LEVELS.map(name => {
      const field = el('input', {
        ...{ type: 'radio', name: 'level', value: name, checked: name === this.level },
        onchange: () => pick(name),
      });
      return el('label', {}, field, el('span', {}, LEVEL_NAMES[name]));
    });
    this.node.replaceChildren(
      el('p', { class: 'when' }, when),
      el('h2', { id: 'opening' }, title),
      ...story.map(text => el('p', {}, text)),
      el('h3', {}, it`Tre sigilli, da avere alla fine del turno ${whole(turns)}`),
      goals,
      el('fieldset', { class: 'levels' }, el('legend', {}, it`L’isola`), levels),
      about,
      el(
        'div',
        { class: 'keys' },
        button(it`Comincia`, () => this.leave(() => this.begin(scenario, this.level)), { class: 'primary' }),
        button(it`Tutte le età`, () => this.leave(this.ages)),
      ),
    );
    pick(this.level);
  }
}

const TRACED = ['oxygen', 'iron', 'methane', 'carbon', 'salts']; // the quantities that the chart can show
export class Finale {
  /** again(): the same island; other(): another one; next(scenario): the age that follows; ages(): all of them;
   *  look(match): the island as it was. */
  constructor(hands) {
    this.hands = hands;
    this.warmth = chart(it`La temperatura alla fine di ogni turno`, [COLDEST, HOTTEST], '°');
    this.air = chart(it`Ciò che è nell’aria alla fine di ogni turno`, [0, 50], '');
    this.node = el('section', { class: 'sheet finale', 'aria-labelledby': 'finale', hidden: true });
  }
  show({ match, records, events, first, scenario }) {
    const { law } = match;
    const won = held(match);
    const turns = [first, ...events.filter(({ kind }) => kind === 'breath').map(event => event.match)];
    const traced = TRACED.filter(name => law.gauges.includes(name));
    const amount = (one, name) => (name === 'iron' ? one.iron : one.air[name]);
    this.warmth.draw([[records.map(one => one.warmth), 'heat']], law.turns);
    this.air.draw(
      traced.map(name => [records.map(one => amount(one, name)), name]),
      law.turns,
    );
    const { title, earth } = HISTORY[scenario];
    this.node.replaceChildren(
      el('p', { class: 'when' }, title),
      el('h2', { id: 'finale', tabindex: '-1' }, verdict(match, won)),
      goalList(law, won),
      el('p', {}, epilogue(match, won)),
      this.replay(turns),
      this.warmth.node,
      this.air.node,
      el(
        'p',
        { class: 'key' },
        traced.map(name => el('span', { class: name }, GAS_NAMES[name])),
      ),
      el('p', { class: 'about' }, it`Punti: ${ranking(match)}.`),
      el('h3', {}, it`Dall’isola alla Terra`),
      el('p', {}, earth),
      this.keys(scenario, won.length),
    );
    this.node.hidden = false;
    this.node.scrollTop = 0;
  }
  /** What the reader can do then. Who has kept the island alive is invited to the next age. */
  keys(scenario, seals) {
    const { again, other, next, ages } = this.hands;
    const after = SCENARIOS[SCENARIOS.indexOf(scenario) + 1];
    const first = seals && after;
    return el(
      'div',
      { class: 'keys' },
      first && button(HISTORY[after].title, () => next(after), { class: 'primary' }),
      button(it`Rigioca`, again, { class: first ? null : 'primary' }),
      button(it`Un’altra isola`, other),
      button(it`Tutte le età`, ages),
    );
  }
  /** A hand that goes through the turns, and shows the island as it was. */
  replay(turns) {
    const last = turns.length - 1;
    const told = el('output', { for: 'replay' });
    const say = turn => (told.textContent = turn ? it`fine del turno ${whole(turn)}` : it`l’inizio`);
    const field = el('input', {
      ...{ type: 'range', id: 'replay', min: 0, max: last, step: 1, value: last },
      oninput: () => {
        const turn = Number(field.value);
        say(turn);
        this.hands.look(turns[turn]);
      },
    });
    say(last);
    return el('p', { class: 'replay' }, el('label', { for: 'replay' }, it`Rivedere l’isola`), field, told);
  }
  hide() {
    this.node.hidden = true;
  }
}
