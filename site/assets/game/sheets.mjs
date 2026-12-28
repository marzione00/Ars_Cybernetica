// The two sheets of a scenario: the one that opens it, with what it asks and how hard it is, and the one that closes it,
// with the seals, what has happened, and a hand that takes the island back through its turns.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { SEALS, held } from './goals.mjs';
import { LEVELS, lawOf } from './laws.mjs';
import { sealed } from './meters.mjs';
import { COLDEST, HOTTEST } from './rules.mjs';
import { chart, ranking } from './story.mjs';
import { EARTH, LEVEL_WORDS, OPENING, SEAL_WORDS, epilogue, verdict } from './tale.mjs';

const sealList = (law, won) =>
  el(
    'ul',
    { class: 'goals' },
    SEALS.map(name => {
      const { label, about } = SEAL_WORDS[name];
      const state = won ? (won.includes(name) ? 'held' : 'missed') : null;
      const told = won && el('span', { class: 'sr-only' }, won.includes(name) ? it`ottenuto` : it`mancato`);
      return el('li', { class: state }, sealed(name), el('b', {}, label), el('span', {}, about(law)), told);
    }),
  );

export class Opening {
  /** begin(level): the reader begins; guided(), free(): prefers a match without a scenario; returns(): goes back. */
  constructor({ begin, guided, free, returns }) {
    Object.assign(this, { level: 'uncertain', below: [] });
    this.goals = el('div');
    this.levels = el(
      'fieldset',
      { class: 'levels' },
      el('legend', {}, it`L’isola`),
      LEVELS.map(name => {
        const field = el('input', {
          ...{ type: 'radio', name: 'level', value: name, checked: name === this.level },
          onchange: () => this.pick(name),
        });
        return el('label', {}, field, el('span', {}, LEVEL_WORDS[name].label));
      }),
    );
    this.about = el('p', { class: 'about', role: 'status' });
    this.node = el(
      'section',
      {
        ...{ class: 'sheet proem', role: 'dialog', 'aria-labelledby': 'opening', hidden: true },
        onkeydown: ({ key }) => key === 'Escape' && this.leave(returns),
      },
      el('p', { class: 'when' }, OPENING.when),
      el('h2', { id: 'opening' }, OPENING.title),
      OPENING.story.map(text => el('p', {}, text)),
      el('h3', {}, OPENING.task),
      this.goals,
      this.levels,
      this.about,
      el(
        'div',
        { class: 'keys' },
        button(it`Comincia`, () => this.leave(() => begin(this.level)), {
          class: 'primary',
        }),
        button(it`Partita guidata`, () => this.leave(guided)),
        button(it`Partita libera`, () => this.leave(free)),
      ),
    );
    this.pick(this.level);
  }
  pick(level) {
    this.level = level;
    this.goals.replaceChildren(sealList(lawOf('oxidation', level)));
    this.about.textContent = LEVEL_WORDS[level].about;
  }
  /** below: the parts of the page that the sheet covers, and that wait meanwhile. */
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

export class Finale {
  /** again(): the same island; other(): another one; level(): another level; look(match): the island as it was. */
  constructor({ again, other, level, look }) {
    Object.assign(this, { again, other, level, look });
    this.warmth = chart(it`La temperatura alla fine di ogni turno`, [COLDEST, HOTTEST], '°');
    this.air = chart(it`Ossigeno, ferro e metano alla fine di ogni turno`, [0, 25], '');
    this.node = el('section', { class: 'sheet finale', 'aria-labelledby': 'finale', hidden: true });
  }
  show({ match, records, events, first }) {
    const { law } = match;
    const won = held(match);
    const turns = [first, ...events.filter(({ kind }) => kind === 'breath').map(event => event.match)];
    const series = pick => records.map(pick);
    this.warmth.draw([[series(one => one.warmth), 'heat']], law.turns);
    this.air.draw(
      [
        [series(one => one.air.oxygen), 'oxygen'],
        [series(one => one.iron), 'iron'],
        [series(one => one.air.methane), 'methane'],
      ],
      law.turns,
    );
    this.node.replaceChildren(
      el('p', { class: 'when' }, OPENING.title),
      el('h2', { id: 'finale', tabindex: '-1' }, verdict(won)),
      sealList(law, won),
      el('p', {}, epilogue(match, won)),
      this.replay(turns),
      this.warmth.node,
      this.air.node,
      el('p', { class: 'key' }, [
        ...[
          ['oxygen', it`ossigeno`],
          ['iron', it`ferro`],
          ['methane', it`metano`],
        ].map(([name, label]) => el('span', { class: name }, label)),
      ]),
      el('p', { class: 'about' }, it`Punti: ${ranking(match)}.`),
      el('h3', {}, EARTH.title),
      el('p', {}, EARTH.story),
      el(
        'div',
        { class: 'keys' },
        button(it`Rigioca`, this.again, { class: 'primary' }),
        button(it`Un’altra isola`, this.other),
        button(it`Un altro livello`, this.level),
      ),
    );
    this.node.hidden = false;
    this.node.scrollTop = 0;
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
        this.look(turns[turn]);
      },
    });
    say(last);
    return el('p', { class: 'replay' }, el('label', { for: 'replay' }, it`Rivedere l’isola`), field, told);
  }
  hide() {
    this.node.hidden = true;
  }
}
