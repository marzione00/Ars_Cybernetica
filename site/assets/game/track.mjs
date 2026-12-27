// The track of the actions: six cards in the order in which they are carried out, with the places that the species take.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { icon } from './icons.mjs';
import { TRACK } from './moves.mjs';
import { ACTION_WORDS, PEOPLE } from './words.mjs';

export class Track {
  /** book(action): the reader chooses an action. */
  constructor(book) {
    this.cards = Object.entries(ACTION_WORDS).map(([action, { label, about }]) => {
      const slots = el('span', { class: 'slots' });
      const left = el('span', { class: 'sr-only' });
      const card = el(
        'button',
        { type: 'button', class: 'card', onclick: () => book(action), data: { action } },
        el('b', {}, label),
        el('small', {}, about),
        slots,
        left,
      );
      return { action, card, slots, left };
    });
    this.node = el(
      'div',
      { class: 'track', role: 'group', 'aria-label': it`Le azioni, nell’ordine in cui si compiono` },
      this.cards.map(({ card }) => card),
    );
  }
  /** free: the actions that the reader can book now; advised: the only one that the guide proposes. */
  show({ track, queue }, free, advised = null) {
    const doing = queue?.[0]?.action;
    for (const { action, card, slots, left } of this.cards) {
      const taken = track[action];
      // What has been carried out leaves the queue: its sign fades.
      const waiting = queue ? queue.filter(one => one.action === action).length : taken.length;
      card.disabled = !free.includes(action) || (advised !== null && advised !== action);
      card.classList.toggle('doing', doing === action);
      card.classList.toggle('advised', advised === action);
      slots.replaceChildren(
        ...Array.from({ length: TRACK[action] }, (_, i) => {
          const done = i < taken.length - waiting;
          return el('i', { class: done ? 'done' : null }, taken[i] === undefined ? null : icon(taken[i], 18));
        }),
      );
      const names = taken.map(species => PEOPLE[species].name).join(', ');
      left.textContent = `${it`posti liberi ${whole(TRACK[action] - taken.length)}`}${names ? `. ${names}` : ''}`;
    }
  }
}
