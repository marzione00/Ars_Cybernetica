// The words that appear over the island for a moment: the beginning of a turn, and what has changed for good.
import { el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { MOMENT_WORDS, SIGN_WORDS } from './tale.mjs';

const LASTS = 2600; // milliseconds

export class Herald {
  constructor() {
    this.node = el('div', { class: 'herald', 'aria-hidden': 'true' });
    this.waiting = [];
  }
  /** Shows a title and a line, after those that are already waiting. What is announced here is also told in words. */
  announce(title, line) {
    this.waiting.push([title, line]);
    if (this.waiting.length === 1) this.next();
  }
  next() {
    if (!this.waiting.length) return this.node.replaceChildren();
    const [title, line] = this.waiting[0];
    this.node.replaceChildren(el('p', { class: 'cry' }, el('b', {}, title), el('span', {}, line)));
    this.timer = setTimeout(
      () => {
        this.waiting.shift();
        this.next();
      },
      still() ? LASTS / 2 : LASTS,
    );
    return undefined;
  }
  silent() {
    clearTimeout(this.timer);
    this.waiting = [];
    this.node.replaceChildren();
  }
  moment(one) {
    this.announce(...MOMENT_WORDS[one.kind](one));
  }
  turn({ turn, law }) {
    const { label, about } = SIGN_WORDS[law.signs[turn]];
    this.announce(it`Turno ${whole(turn + 1)} di ${whole(law.turns)}`, `${label}: ${about}`);
  }
}
