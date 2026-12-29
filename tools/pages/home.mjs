// The first page: the parts with their chapters.
import { EN, both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS, titleOf } from '../../site/assets/chapters/chapters.mjs';
import { drawn } from '../../site/assets/figures/index.mjs';
import { drawing, manuscript } from './chapter.mjs';
import {
  LABS,
  NAME,
  ROMAN,
  SUBTITLE,
  byPart,
  escape,
  labAddress,
  labLink,
  lexiconLink,
  page,
  place,
} from './frame.mjs';

export async function homePage() {
  const where = place('index.html', 'index.html');
  const stand = symbol =>
    `<span class="stand"><svg class="symbol" width="70" height="70" aria-hidden="true"><use href="${where.root}assets/images/symbols.svg#${symbol}"/></svg></span>`;
  const covers = new Map();
  for (const chapter of CHAPTERS) {
    const { scene } = await drawn(manuscript(chapter).copertina);
    covers.set(chapter.number, scene.frame().toString());
  }
  const card = one => `        <li>
          ${stand(one.symbol)}
          <div>
            <p class="eyebrow">${both('Capitolo', 'Chapter')} ${one.number}</p>
            <h3><a href="${where.home}${one.path}/">${escape(titleOf(one))}</a></h3>
            <p class="use">${escape(one.use)}</p>
            <p>${escape(one.about)}</p>
          </div>
          <div class="cover">${covers.get(one.number)}</div>
        </li>`;
  const part = ({ name, about }, chapters) => `    <section class="part">
      <h2><span>${both('Parte', 'Part')} ${ROMAN[chapters[0].part]}</span> ${escape(name)}</h2>
      <p>${escape(about)}</p>
      <ol class="choices">
${chapters.map(card).join('\n')}
      </ol>
    </section>`;
  /** A place where one works on a model: the forge, or a laboratory. */
  const door = (symbol, address, name, about) => `    <section class="door">
      ${stand(symbol)}
      <div>
        <h2><a href="${address}">${name}</a></h2>
        <p>${about}</p>
      </div>
    </section>`;
  const main = `  <main class="page" id="testo">
    <div class="opening">
      <div>
        <h1>Ars <em>Cybernetica</em></h1>
        <p class="ask">${SUBTITLE}</p>
        <p class="motto" lang="la">sine gubernatore</p>
        <p class="tools"><a class="button primary" href="${where.home}${CHAPTERS[0].path}/">${both('Comincia dal capitolo 1', 'Begin with chapter 1')}</a> <a class="button" href="${labLink(where)}">${both('Apri la fucina', 'Open the forge')}</a></p>
      </div>
      <p class="lead">${both(
        'Un percorso interattivo sui sistemi che si regolano, con una fucina per costruirli. La prima parte tratta delle macchine che correggono un errore e dell’ordine che si forma da sé, la seconda dei sistemi immunitari e dei virus informatici, la terza delle popolazioni e delle comunità di viventi, la quarta della biosfera e della teoria di Gaia, la quinta mette a confronto i regolatori incontrati. Il filo che le unisce è una domanda antica, chi governi quando il posto del governatore è vuoto. La accompagna la vicenda di Themis, un’isola vulcanica nella quale quel posto non è mai stato occupato. I calcoli si svolgono nel browser, senza registrazione né installazioni.',
        'An interactive path through systems that regulate themselves, with a forge to build them. The first part deals with machines that correct an error and with order that forms by itself, the second with immune systems and computer viruses, the third with populations and communities of living things, the fourth with the biosphere and Gaia theory, and the fifth compares the regulators met along the way. The thread that joins them is an ancient question, who governs when the governor’s place is empty. It is accompanied by the story of Themis, a volcanic island where that place has never been filled. The calculations take place in the browser, with no registration and nothing to install.',
      )}</p>
    </div>
${EN ? '' : '    <p id="english" class="again" lang="en" hidden><a class="button" href="en/" hreflang="en">This site is also available in English</a></p>\n'}    <section class="isle" aria-label="${both('L’isola di Themis', 'The island of Themis')}">
      <h2>${both('Diciotto anelli, nessun governatore', 'Eighteen loops, no governor')}</h2>
      <p>${both(
        'Ogni capitolo aggiunge un anello all’isola, e mostra che cosa vi corrisponde sulla Terra.',
        'Every chapter adds a loop to the island, and shows what answers to it on the Earth.',
      )}</p>
      <figure class="figure" id="isle" data-figure="isola">
        <div class="stage" tabindex="0">${await drawing('isola')}</div>
        <figcaption>${both('Lo spaccato di Themis, dal porto al Tifone.', 'The section of Themis, from the harbour to Typhon.')}</figcaption>
      </figure>
    </section>
${byPart(part)}
${door(
  'omeostato',
  labLink(where),
  both('La fucina', 'The forge'),
  both(
    'Ogni esperimento dei capitoli è un programma di poche righe. La fucina lo apre in un editor, lo esegue un’istruzione alla volta e disegna le stringhe, gli andamenti e gli anelli causali che ne risultano.',
    'Every experiment in the chapters is a program of a few lines. The forge opens it in an editor, runs it one instruction at a time and draws the strings, the courses and the causal loops that result.',
  ),
)}
${door(
  'lessico',
  lexiconLink(where),
  both('Lessico', 'Lexicon'),
  both(
    'Le nozioni del percorso, dalla retroazione alla specie chiave, ciascuna con ciò che le corrisponde in una macchina, in un corpo, in una comunità e in un pianeta.',
    'The notions of the path, from feedback to the keystone species, each with what answers to it in a machine, in a body, in a community and on a planet.',
  ),
)}
${LABS.map(one => door(one.symbol, labAddress(where, one), one.title, one.about)).join('\n')}
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${NAME} · ${SUBTITLE}`,
      description: both(
        'Un percorso interattivo su cibernetica, sistemi immunitari, virus informatici e teoria di Gaia, con una fucina di esperimenti.',
        'An interactive path on cybernetics, immune systems, computer viruses and Gaia theory, with a forge of experiments.',
      ),
      styles: ['common/page', 'home/home', 'figures/figures'],
      script: 'home/home',
      figures: ['isola'],
      current: 'home',
      main,
    }),
  ];
}
