// The six species as they are now: their points, their colonies, how they live, who governs them.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';
import { fate } from './breath.mjs';
import { icon } from './icons.mjs';
import { homes, lives, total, vigour } from './rules.mjs';
import { TRAIT_WORDS } from './tale.mjs';
import { FATES, PEOPLE, PLAYER_NAMES } from './words.mjs';

/** What will happen to the colonies of a species in its territories: how many flourish, resist and suffer. */
function prospects(match, species) {
  const life = lives(match)[species];
  const counts = { 1: 0, 0: 0, [-1]: 0 };
  for (const place of homes(match, species))
    counts[fate(vigour(match, species, place, life), match, species)] += 1;
  return [1, 0, -1].filter(one => counts[one]).map(one => `${FATES[one]} ${it`in ${whole(counts[one])}`}`);
}
function row({ match, players, now }, species) {
  const { name, trade, effect } = PEOPLE[species];
  const mate = match.unions[species];
  return el(
    'li',
    { 'aria-current': now?.species === species ? 'true' : null },
    icon(species, 34),
    el('b', {}, name),
    el('strong', {}, whole(match.scores[species])),
    el(
      'p',
      {},
      `${trade} (${effect}). `,
      it`Preferisce ${number(match.best[species], 0)}°. Colonie ${whole(total(match, species))}, territori ${whole(homes(match, species).length)}`,
      match.over ? '. ' : `: ${prospects(match, species).join(', ') || '–'}. `,
      mate === null ? '' : it`Fusa con ${PEOPLE[mate].name}. `,
      match.resting[species] ? it`In questo turno si modera. ` : '',
      it`Giocatore: ${PLAYER_NAMES[players[species]]}.`,
    ),
    match.traits && el('ul', { class: 'traits' }, traitsOf(match, species)),
  );
}
/** What a species has acquired, with its talent. */
const traitsOf = (match, species) =>
  match.traits?.[species].map(one => {
    const { label, about } = TRAIT_WORDS[one];
    return el('li', {}, el('b', {}, label), ` ${about}`);
  });
export class People {
  constructor() {
    this.list = el('ul', { class: 'species' });
    this.node = el(
      'div',
      {},
      el('p', { class: 'about' }, it`Ogni colonia viva alla fine di un turno vale un punto.`),
      this.list,
    );
  }
  show(session) {
    this.list.replaceChildren(...session.match.law.present.map(species => row(session, species)));
  }
}
