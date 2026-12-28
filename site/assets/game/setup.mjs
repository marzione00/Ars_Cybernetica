// How a match is prepared: the scenario, who governs each species, how well the others play, which rules are on, how the
// island is drawn; and what happens on a hundred islands without a reader.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, percent, whole } from '../common/numbers.mjs';
import { heads, menu } from '../play/page.mjs';
import { drawings } from '../play/scene.mjs';
import { SKILLS } from './rivals.mjs';
import { SPECIES } from './rules.mjs';
import { PLAYERS } from './session.mjs';
import { OPENING } from './tale.mjs';
import { trials } from './trials.mjs';
import { PEOPLE, PLAYER_NAMES, SKILL_NAMES } from './words.mjs';

const MATCHES = 100;

const toggle = (label, checked) => {
  const box = el('input', { type: 'checkbox', checked });
  return [box, el('label', { class: 'toggle' }, box, label)];
};
export class Setup {
  /** begin(options): a new match; guided(): the match that explains the rules; opens(): the opening of the scenario;
   *  prefer(kind): the drawing. */
  constructor({ begin, guided, opens, prefer }) {
    this.asked = 0;
    this.players = PEOPLE.map(({ name }) =>
      menu(
        name,
        PLAYERS.map(one => [one, PLAYER_NAMES[one]]),
        () => {},
      ),
    );
    this.skill = menu(
      it`Gli altri sono`,
      Object.keys(SKILLS).map(one => [one, SKILL_NAMES[one]]),
      () => {},
      'keen',
    );
    const [clouds, cloudy] = toggle(it`le nubi raffreddano`, true);
    const [viruses, ill] = toggle(it`i virus colpiscono chi è fitto`, true);
    Object.assign(this, { clouds, viruses });
    this.drawing = drawings(prefer);
    this.rows = el('tbody');
    this.told = el('p', { class: 'about', role: 'status' });
    this.node = el(
      'div',
      {},
      el('h2', {}, it`Scenario`),
      button(OPENING.title, opens, { class: 'primary' }),
      el('h2', {}, it`Partita libera`),
      el(
        'div',
        { class: 'tools' },
        button(it`Nuova isola`, () => begin(this.options)),
        button(it`Partita guidata`, guided),
      ),
      el('h2', {}, it`Chi governa`),
      el('div', { class: 'choices' }, this.players, this.skill),
      el('h2', {}, it`Regole`),
      cloudy,
      ill,
      this.drawing,
      el('h2', {}, it`Quando nessuno guarda`),
      el(
        'p',
        { class: 'about' },
        it`Cento isole con i giocatori scelti qui sopra. Le persone sono sostituite da giocatori egoisti.`,
      ),
      button(it`Gioca cento partite`, () => this.experiment()),
      this.told,
      el('table', {}, heads([it`Specie`, it`punti in media`, it`vittorie`]), this.rows),
    );
    this.write({ players: SPECIES.map((_, species) => (species ? 'selfish' : 'person')), skill: 'keen' });
  }
  write({ players, skill }) {
    this.players.forEach((one, species) => (one.querySelector('select').value = players[species]));
    this.skill.querySelector('select').value = skill;
  }
  get options() {
    const players = this.players.map(one => one.querySelector('select').value);
    const skill = this.skill.querySelector('select').value;
    return { players, skill, rules: { clouds: this.clouds.checked, viruses: this.viruses.checked } };
  }
  experiment() {
    const ask = ++this.asked;
    const { players, rules } = this.options;
    const work = trials(MATCHES, {
      players: players.map(one => (one === 'person' ? 'selfish' : one)),
      rules,
    });
    // One match at a time, so that the page goes on answering.
    const step = () => {
      const { done, value } = ask === this.asked ? work.next() : { done: true };
      if (done) return;
      this.result(value);
      setTimeout(step, 0);
    };
    step();
  }
  result({ done, lasted, wins, scores }) {
    this.told.textContent = it`Isole ancora abitabili: ${percent(lasted / done, 0)} di ${whole(done)}.`;
    this.rows.replaceChildren(
      ...PEOPLE.map(({ name }, species) =>
        el(
          'tr',
          {},
          el('th', { scope: 'row' }, name),
          el('td', {}, number(scores[species], 0)),
          el('td', {}, whole(wins[species])),
        ),
      ),
    );
  }
}
