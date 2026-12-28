// The three mutations that are offered to the reader: three cards in the place of the track.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { TRAIT_WORDS } from './tale.mjs';

/** The figures of the mutations, on a square of 32. */
const FIGURES = {
  catalase: 'M16 4l10 4v8q0 8-10 12Q6 24 6 16V8zM11 16l4 4 7-8',
  pigment: 'M16 4v24M5.6 10l20.8 12M5.6 22l20.8-12M16 10l-4-4M16 10l4-4M16 22l-4 4M16 22l4 4',
  thrift: 'M6 14h20q0 11-10 11T6 14zM11 9q2-3 0-5M16 9q2-3 0-5M21 9q2-3 0-5',
  biofilm: 'M4 22q4-6 8 0t8 0 8 0M4 27h24M9 14a3 3 0 1 0 .1 0M17 11a4 4 0 1 0 .1 0M24 15a2.5 2.5 0 1 0 .1 0',
  flagellum: 'M5 12a6 5 0 1 0 12 0 6 5 0 1 0-12 0M17 13q4 2 3 6t3 6 5 3',
  anchor: 'M16 9v18M16 9a2.8 2.8 0 1 1 .1 0M10 14h12M5 18q1 9 11 9t11-9',
  division: 'M12 9a7 7 0 1 0 0 14M20 9a7 7 0 1 1 0 14M16 5v22',
  builder: 'M4 27h24M7 27V17h5v10M12 27V11h6v16M18 27v-8h6v8',
};
export class Hand {
  /** choose(mutation): the reader takes a card. */
  constructor(choose) {
    this.choose = choose;
    this.node = el('div', {
      class: 'hand',
      role: 'group',
      'aria-label': it`Mutazioni offerte`,
      hidden: true,
    });
  }
  /** offers: three mutations, or nothing. */
  show(offers = []) {
    this.node.hidden = !offers.length;
    this.node.replaceChildren(
      ...offers.map(one =>
        el(
          'button',
          { type: 'button', class: 'card mutation', onclick: () => this.choose(one) },
          svg('svg', { viewBox: '0 0 32 32', 'aria-hidden': 'true' }, svg('path', { d: FIGURES[one] })),
          el('b', {}, TRAIT_WORDS[one].label),
          el('small', {}, TRAIT_WORDS[one].about),
        ),
      ),
    );
  }
}
