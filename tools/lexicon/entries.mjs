// All of the entries of the lexicon, in the language that is being written and in its alphabetical order; and what a
// chapter needs to know of them.
import { LANG, both } from '../../site/assets/common/i18n.mjs';
import { BIOSPHERE } from './biosphere.mjs';
import { DEFENCE } from './defence.mjs';
import { ECOLOGY } from './ecology.mjs';
import { REGULATION } from './regulation.mjs';

/** The four areas, with their names. */
export const AREAS = [
  ['regulation', both('Regolazione e ordine', 'Regulation and order'), REGULATION],
  ['defence', both('Difesa e vita in comune', 'Defence and living together'), DEFENCE],
  ['ecology', both('Popolazioni e comunità', 'Populations and communities'), ECOLOGY],
  ['biosphere', both('Biosfera e confronto', 'Biosphere and comparison'), BIOSPHERE],
];
/** A name as the alphabet wants it: an article or an accent at the beginning does not count. */
const sorted = text => text.replace(/^(?:Le|Il|La|L’|The) ?/, '');
export const ENTRIES = AREAS.flatMap(([area, , list]) =>
  list.map(({ id, term, about, elsewhere, see, near }) => ({
    ...{ id, area, see, near },
    term: both(...term),
    about: both(...about),
    elsewhere: both(...elsewhere),
  })),
).sort((a, b) => sorted(a.term).localeCompare(sorted(b.term), LANG));
export const letterOf = ({ term }) => sorted(term)[0].normalize('NFD')[0].toUpperCase();
/** The entries that a chapter explains. */
export const entriesOf = path => ENTRIES.filter(({ see }) => see.some(one => one.startsWith(path + '#')));
