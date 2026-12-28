// What is known of a territory that the reader touches: its ground, who lives there, and what the end of the turn holds.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { fate } from './breath.mjs';
import { dwellers } from './flat.mjs';
import { icon } from './icons.mjs';
import { VOLCANO, lives, roomIn, vigour } from './rules.mjs';
import { FATES, GROUND_NAMES, PEOPLE } from './words.mjs';

export class Place {
  constructor() {
    this.node = el('div', { class: 'place-card', role: 'status', hidden: true });
  }
  /** place: a territory, or null to say nothing. */
  show(match, place) {
    this.node.hidden = place === null;
    if (place === null) return;
    const life = lives(match);
    const free = roomIn(match, place);
    const about =
      place === VOLCANO
        ? it`Nessuno vi abita. Emette gas oppure cenere.`
        : free
          ? it`Posti liberi: ${whole(free)}.`
          : it`Non c’è più posto.`;
    this.node.replaceChildren(
      el('b', {}, GROUND_NAMES[match.grounds[place]]),
      ...dwellers(match, place).map(([species, many]) =>
        el(
          'p',
          {},
          icon(species, 22),
          ` ${PEOPLE[species].name} ${whole(many)}, ${FATES[fate(vigour(match, species, place, life[species]), match, species)]}`,
        ),
      ),
      el('p', {}, about),
    );
  }
}
