// The page of the lexicon: every notion with its meaning, what answers to it in the other subjects of the path, the
// sections that explain it. It can be read without its script, which adds the search.
import { both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS } from '../../site/assets/chapters/chapters.mjs';
import { inline, manuscript } from './chapter.mjs';
import { LEXICON, NAME, escape, page, place } from './frame.mjs';
import { AREAS, ENTRIES, letterOf } from '../lexicon/entries.mjs';

const termOf = id => ENTRIES.find(one => one.id === id).term;
/** The sections of every chapter, by their address. */
const SECTIONS = new Map(
  CHAPTERS.flatMap(chapter =>
    manuscript(chapter).sections.map(({ id, title }) => [
      `${chapter.path}#${id}`,
      `${chapter.number}, ${both(`«${inline(title)}»`, `“${inline(title)}”`)}`,
    ]),
  ),
);
/** The way to a section, with the number of its chapter. */
const section = (where, address) =>
  `<a href="${where.home}${address.replace('#', '/#')}">${SECTIONS.get(address)}</a>`;
function article(where, { id, area, term, about, elsewhere, see, near }) {
  const sections = see.map(one => section(where, one)).join('; ');
  const others = near.map(one => `<a href="#${one}">${escape(termOf(one))}</a>`).join(', ');
  return `      <article id="${id}" data-area="${area}">
        <h3>${escape(term)}</h3>
        <p>${escape(about)}</p>
        <p class="elsewhere"><b>${both('Corrispondenze', 'Counterparts')}</b> ${escape(elsewhere)}</p>
        <p class="ways">${both('Capitolo', 'Chapter')} ${sections}</p>
        <p class="ways">${both('Voci vicine', 'Related entries')}: ${others}</p>
      </article>`;
}
export function lexiconPage() {
  const where = place(...LEXICON);
  const letters = [...new Set(ENTRIES.map(letterOf))];
  const groups = letters.map(letter => {
    const own = ENTRIES.filter(one => letterOf(one) === letter);
    return `    <section class="letter" aria-labelledby="letter-${letter}">
      <h2 id="letter-${letter}">${letter}</h2>
${own.map(one => article(where, one)).join('\n')}
    </section>`;
  });
  const main = `  <main class="page lexicon" id="testo">
    <h1>${both('Lessico', 'Lexicon')}</h1>
    <p class="lead">${both(
      `La stessa forma ritorna in una macchina, in un corpo, in un branco e in un pianeta. Il lessico raccoglie le ${ENTRIES.length} nozioni del percorso, ciascuna con il suo significato e con ciò che le corrisponde in altri campi. Il confronto indica dove la somiglianza si arresta.`,
      `The same form returns in a machine, in a body, in a herd and in a planet. The lexicon gathers the ${ENTRIES.length} notions of the path, each with its meaning and with what answers to it in other fields. The comparison shows where the likeness stops.`,
    )}</p>
    <div id="search" data-areas="${escape(JSON.stringify(AREAS.map(([id, name]) => [id, name])))}"></div>
    <nav class="letters" aria-label="${both('Lettere', 'Letters')}">
      ${letters.map(letter => `<a href="#letter-${letter}">${letter}</a>`).join('\n      ')}
    </nav>
${groups.join('\n')}
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${both('Lessico', 'Lexicon')} · ${NAME}`,
      description: both(
        'Le nozioni di cibernetica, immunologia, ecologia e teoria di Gaia usate nel percorso, con le loro corrispondenze.',
        'The notions of cybernetics, immunology, ecology and Gaia theory used in the path, with their counterparts.',
      ),
      styles: ['common/page', 'lexicon/lexicon'],
      script: 'lexicon/main',
      current: 'lexicon',
      main,
    }),
  ];
}
