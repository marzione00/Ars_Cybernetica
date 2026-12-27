// The first page: the parts of the book with their chapters.
import { EN, both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS, PARTS } from '../../site/assets/book/chapters.mjs';
import { drawn } from '../../site/assets/figures/index.mjs';
import { drawing, manuscript } from './chapter.mjs';
import { LABS, NAME, SUBTITLE, escape, labAddress, labLink, page, place } from './frame.mjs';

const ROMAN = ['I', 'II', 'III', 'IV'];
export async function homePage() {
  const where = place('index.html', 'index.html');
  const stand = (symbol, size) =>
    `<span class="stand"><svg class="symbol" width="${size}" height="${size}" aria-hidden="true"><use href="${where.root}assets/images/symbols.svg#${symbol}"/></svg></span>`;
  const covers = new Map();
  for (const chapter of CHAPTERS.filter(({ ready }) => ready)) {
    const { scene } = await drawn(manuscript(chapter).copertina);
    covers.set(chapter.number, scene.frame().toString());
  }
  const card = ({ number, path, symbol, title, use, about, ready }) => {
    const name = escape(title.join(' '));
    return `        <li class="${ready ? 'ready' : 'later'}">
          ${stand(symbol, ready ? 70 : 46)}
          <div>
            <p class="eyebrow">${both('Capitolo', 'Chapter')} ${number}${ready ? '' : both(' · in preparazione', ' · in preparation')}</p>
            <h3>${ready ? `<a href="${where.home}${path}/">${name}</a>` : name}</h3>
            <p class="use">${escape(use)}</p>
            <p>${escape(about)}</p>
          </div>${ready ? `\n          <div class="cover">${covers.get(number)}</div>` : ''}
        </li>`;
  };
  const tool = one => `    <section class="machine-path">
      ${stand(one.symbol, 70)}
      <div>
        <h2><a href="${labAddress(where, one)}">${one.title}</a></h2>
        <p>${one.about}</p>
      </div>
    </section>`;
  const main = `  <main class="page" id="testo">
    <div class="opening">
      <div>
        <h1>Ars <em>Cybernetica</em></h1>
        <p class="ask">${SUBTITLE}</p>
        <p class="motto" lang="la">sine gubernatore</p>
        <p class="tools"><a class="button primary" href="${where.home}${CHAPTERS[0].path}/">${both('Comincia dal capitolo 1', 'Begin with chapter 1')}</a> <a class="button" href="${labLink(where)}">${both('Apri l’officina', 'Open the workshop')}</a></p>
      </div>
      <p class="lead">${both(
        'Un libro online sui sistemi che si regolano, con un’officina per costruirli. La prima parte tratta delle macchine che correggono un errore, la seconda dei sistemi immunitari e dei virus informatici, la terza della biosfera e della teoria di Gaia. Il filo che le unisce è una domanda antica, chi governi quando il posto del governatore è vuoto. La accompagna la vicenda di Themis, un’isola vulcanica nella quale quel posto non è mai stato occupato. I calcoli si svolgono nel browser, senza registrazione né installazioni.',
        'An online book about systems that regulate themselves, with a workshop to build them. The first part deals with machines that correct an error, the second with immune systems and computer viruses, the third with the biosphere and Gaia theory. The thread that joins them is an ancient question, who governs when the governor’s place is empty. It is accompanied by the story of Themis, a volcanic island where that place has never been filled. The calculations take place in the browser, with no registration and nothing to install.',
      )}</p>
    </div>
${EN ? '' : '    <p id="english" class="again" lang="en" hidden><a class="button" href="en/" hreflang="en">This site is also available in English</a></p>\n'}    <section class="isle" aria-label="${both('L’isola di Themis', 'The island of Themis')}">
      <h2>${both('Quindici anelli, nessun governatore', 'Fifteen loops, no governor')}</h2>
      <p>${both(
        'Ogni capitolo aggiunge un anello all’isola, e mostra che cosa vi corrisponde sulla Terra.',
        'Every chapter adds a loop to the island, and shows what answers to it on the Earth.',
      )}</p>
      <figure class="figure" id="isle" data-figure="isola">
        <div class="stage" tabindex="0">${await drawing('isola')}</div>
        <figcaption>${both('Lo spaccato di Themis, dal porto al Tifone.', 'The section of Themis, from the harbour to Typhon.')}</figcaption>
      </figure>
    </section>
${PARTS.map(
  ({ name, about }, i) => `    <section class="part">
      <h2><span>${both('Parte', 'Part')} ${ROMAN[i]}</span> ${escape(name)}</h2>
      <p>${escape(about)}</p>
      <ol class="choices">
${CHAPTERS.filter(({ part }) => part === i)
  .map(card)
  .join('\n')}
      </ol>
    </section>`,
).join('\n')}
    <section class="machine-path">
      ${stand('omeostato', 70)}
      <div>
        <h2><a href="${labLink(where)}">${both('L’officina', 'The workshop')}</a></h2>
        <p>${both(
          'Ogni esperimento del libro è un programma di poche righe. L’officina lo apre in un editor, lo esegue un’istruzione alla volta e disegna le stringhe, gli andamenti e gli anelli causali che ne risultano.',
          'Every experiment in the book is a program of a few lines. The workshop opens it in an editor, runs it one instruction at a time and draws the strings, the courses and the causal loops that result.',
        )}</p>
      </div>
    </section>
${LABS.map(tool).join('\n')}
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${NAME} · ${SUBTITLE}`,
      description: both(
        'Un libro online con officina su cibernetica, sistemi immunitari, virus informatici e teoria di Gaia.',
        'An online book with a workshop on cybernetics, immune systems, computer viruses and Gaia theory.',
      ),
      styles: ['home/home', 'figures/figures'],
      script: 'home/home',
      figures: ['isola'],
      current: 'home',
      main,
    }),
  ];
}
