// The sheets of the island: the list of the experiments, how one of them was made, the comparison at the end.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { Sheet } from '../play/sheet.mjs';
import { EXPERIMENTS } from './experiments.mjs';
import { HISTORY } from './history.mjs';
import { completed } from './record.mjs';

export class Choice extends Sheet {
  /** opens(name): an experiment has been chosen; free(): a free island; returns(): the reader goes back. */
  constructor({ opens, free, returns }) {
    super('choice', returns, 'choice-title');
    this.opens = opens;
    this.count = el('p', { class: 'when' });
    this.list = el('ol');
    this.node.append(
      this.count,
      el('h2', { id: 'choice-title' }, it`Esperimenti celebri`),
      el(
        'p',
        { class: 'about' },
        it`Otto osservazioni e prove che hanno formato l’ecologia, da ripetere su un’isola. Su un’isola libera nulla è richiesto, e si interviene a piacere.`,
      ),
      this.list,
      el(
        'div',
        { class: 'keys' },
        button(it`Isola libera`, () => this.leave(free), { class: 'primary' }),
      ),
    );
  }
  open(below) {
    const done = completed();
    this.count.textContent = it`Completati: ${whole(done.length)} di ${whole(EXPERIMENTS.length)}`;
    this.list.replaceChildren(
      ...EXPERIMENTS.map(({ name }) => {
        const { title, when } = HISTORY[name];
        const made = done.includes(name);
        return el(
          'li',
          { class: made ? 'made' : null },
          el(
            'button',
            { type: 'button', onclick: () => this.leave(() => this.opens(name)) },
            el('b', {}, title),
            el('small', {}, when),
            made && el('span', { class: 'sr-only' }, it`, completato`),
          ),
        );
      }),
    );
    super.open(below);
  }
}
/** How an experiment was made, and how it is repeated here. */
export class Story extends Sheet {
  /** begin(): the reader goes on; choose(): the list of the experiments. */
  constructor({ begin, choose }) {
    super('story', begin, 'story-title');
    this.title = el('h2', { id: 'story-title' });
    this.when = el('p', { class: 'when' });
    this.text = el('div');
    this.node.append(
      this.when,
      this.title,
      this.text,
      el(
        'div',
        { class: 'keys' },
        button(it`Comincia`, () => this.leave(begin), { class: 'primary' }),
        button(it`Esperimenti celebri`, () => this.leave(choose)),
      ),
    );
  }
  tell(name, below) {
    const { title, when, story } = HISTORY[name];
    this.title.textContent = title;
    this.when.textContent = when;
    this.text.replaceChildren(...story.map(text => el('p', {}, text)));
    this.open(below);
  }
}
/** What was found then, and what has been found here. */
export class Comparison extends Sheet {
  /** address(chapter): where a section of a chapter is; next(): the list; returns(): the island goes on. */
  constructor({ address, choose, returns }) {
    super('comparison', returns, 'comparison-title');
    this.address = address;
    this.when = el('p', { class: 'when' });
    this.title = el('h2', { id: 'comparison-title' });
    this.text = el('div');
    this.keys = el('div', { class: 'keys' });
    this.choose = button(it`Altri esperimenti`, () => this.leave(choose), { class: 'primary' });
    this.stay = button(it`Rimani sull’isola`, () => this.leave(returns));
    this.node.append(this.when, this.title, this.text, this.keys);
  }
  tell({ experiment, notes, reached }, below) {
    const { title, when, then, here } = HISTORY[experiment.name];
    this.when.textContent = when;
    this.title.textContent = title;
    this.text.replaceChildren(
      el('h3', {}, it`L’originale`),
      el('p', {}, then),
      el('h3', {}, it`Sull’isola`),
      el('p', {}, here(notes, reached)),
    );
    const link = el('a', { class: 'button', href: this.address(experiment.chapter) }, it`Nel percorso`);
    this.keys.replaceChildren(this.choose, this.stay, link);
    this.open(below);
  }
}
