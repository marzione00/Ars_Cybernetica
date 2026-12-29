// The licence, the sources and the limits of the site.
import { readFileSync } from 'node:fs';
import { both } from '../../site/assets/common/i18n.mjs';
import { LICENCE, NAME, SITE, page, place } from './frame.mjs';

const { version } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
const OWN = 'CC BY-NC-SA 4.0';
const book = (author, title, rest) => `      <li>${author}, <cite>${title}</cite>, ${rest}.</li>`;

export function creditsPage() {
  const where = place('crediti.html', 'credits.html');
  const parts = [
    ['ambito', both('Ambito della licenza', 'Scope of the licence')],
    ['usi', both('Usi permessi', 'Permitted uses')],
    ['citare', both('Come citare', 'How to cite')],
    ['libri', both('Libri e articoli', 'Books and articles')],
    ['calcolo', both('Oggetto dei calcoli', 'Object of the calculations')],
    ['dati', both('Dati', 'Data')],
    ['ripresi', both('Materiali ripresi', 'Material reused')],
    ['garanzie', both('Garanzie e versione', 'Warranty and version')],
  ];
  const h2 = id => `    <h2 id="${id}">${parts.find(([name]) => name === id)[1]}</h2>`;
  const row = (what, who, licence) =>
    `          <tr>
            <th scope="row">${what}</th>
            <td>${who}</td>
            <td>${licence}</td>
          </tr>`;
  const main = `  <main class="page credits" id="testo">
    <h1>${both('Licenza e crediti', 'Licence and credits')}</h1>
    <div class="licence">
      <p><strong>${NAME}, © 2026 Marzio De Corato</strong></p>
      <p>${both(
        `Capitoli, programmi, esercizi, disegni, documentazione e codice originale sono distribuiti con licenza <a rel="license" href="${LICENCE}deed.it">Creative Commons Attribuzione, Non commerciale, Condividi allo stesso modo 4.0 Internazionale</a> (${OWN}).`,
        `Chapters, programs, exercises, drawings, documentation and original code are distributed under the <a rel="license" href="${LICENCE}deed.en">Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International</a> licence (${OWN}).`,
      )}</p>
    </div>
    <nav class="contents" aria-label="${both('In questa pagina', 'On this page')}">
${parts.map(([id, text]) => `      <a href="#${id}">${text}</a>`).join('\n')}
    </nav>
${h2('ambito')}
    <div class="wide" tabindex="0" role="region" aria-label="${both('Ambito delle licenze', 'Scope of the licences')}">
      <table>
        <thead>
          <tr>
            <th scope="col">${both('Parte del sito', 'Part of the site')}</th>
            <th scope="col">${both('Titolare', 'Holder')}</th>
            <th scope="col">${both('Licenza', 'Licence')}</th>
          </tr>
        </thead>
        <tbody>
${row(both('Capitoli, programmi, esercizi e figure', 'Chapters, programs, exercises and figures'), 'Marzio De Corato', OWN)}
${row(both('Linguaggio, simulatore e fucina', 'Language, simulator and forge'), 'Marzio De Corato', OWN)}
${row(both('Struttura delle pagine e motore delle figure, da Ars Programmandi e Ars Computandi Quantica', 'Structure of the pages and engine of the figures, from Ars Programmandi and Ars Computandi Quantica'), 'Marzio De Corato', OWN)}
${row(both('Impostazione dei capitoli, da Ars Inferendi', 'Layout of the chapters, from Ars Inferendi'), 'Marzio De Corato', OWN)}
${row(both('Sfondo a esagoni, da SistemiLab', 'Hexagonal background, from SistemiLab'), both('Marzio De Corato e Danilo Bruschi', 'Marzio De Corato and Danilo Bruschi'), OWN)}
${row(both('Caratteri tipografici', 'Typefaces'), both('autori di Chakra Petch e IBM Plex', 'authors of Chakra Petch and IBM Plex'), 'SIL Open Font License 1.1')}
        </tbody>
      </table>
    </div>
${h2('usi')}
    <p>${both(
      'Il materiale si può copiare, distribuire e modificare, anche in un corso, alle condizioni della licenza: indicare l’autore e le modifiche, escludere gli usi commerciali, distribuire le opere derivate con la stessa licenza.',
      'The material may be copied, distributed and modified, in a course too, under the conditions of the licence: state the author and the changes, exclude commercial uses, distribute derived works under the same licence.',
    )}</p>
    <p>${both('I programmi scritti nell’editor appartengono a chi li scrive.', 'The programs written in the editor belong to whoever writes them.')}</p>
${h2('citare')}
    <pre tabindex="0">Marzio De Corato, ${NAME}, ${both('versione', 'version')} ${version}, 2026.
${SITE}
${OWN}</pre>
${h2('libri')}
    <p>${both(
      'Ars Cybernetica espone con parole proprie argomenti trattati nelle opere seguenti. Ogni capitolo elenca in fondo gli articoli da cui provengono i dati storici e i risultati, che i programmi ricalcolano.',
      'Ars Cybernetica sets out in its own words subjects treated in the following works. Each chapter lists at its end the articles from which the historical data and the results come; the programs compute the results again.',
    )}</p>
    <ul>
${[
  book('D. Floreano, C. Mattiussi', 'Bio-Inspired Artificial Intelligence', 'MIT Press, 2008'),
  book(
    'G. M. Edelman',
    both('Darwinismo neurale', 'Neural Darwinism'),
    both('Einaudi, 1995', 'Basic Books, 1987'),
  ),
  book('S. A. Kauffman', 'The Origins of Order', 'Oxford University Press, 1993'),
  book(
    'G. Nicolis, I. Prigogine',
    both('La complessità', 'Exploring Complexity'),
    both('Einaudi, 1991', 'Freeman, 1989'),
  ),
  book('T. Tyrrell', 'On Gaia', 'Princeton University Press, 2013'),
  book('J. E. Lovelock', 'Gaia. A New Look at Life on Earth', 'Oxford University Press, 2000'),
  book('M. L. Cain, W. D. Bowman, S. D. Hacker', 'Ecology', 'Sinauer, 2011'),
  book('J. Morris, D. Hartl, A. Knoll, R. Lue', 'Biology: How Life Works', 'Freeman, 2016'),
  book(
    'F. Jabr',
    both('Una creatura chiamata Terra', 'Becoming Earth'),
    both('Aboca, 2025', 'Random House, 2024'),
  ),
].join('\n')}
    </ul>
    <p>${both(
      'L’isola di Themis, i suoi abitanti e i suoi registri sono invenzioni di Ars Cybernetica. I nomi, le date e le misure delle parti storiche provengono dalle fonti citate.',
      'The island of Themis, its inhabitants and its registers are inventions of Ars Cybernetica. The names, dates and measurements of the historical parts come from the sources cited.',
    )}</p>
${h2('calcolo')}
    <p>${both(
      'I programmi descrivono sistemi astratti. Le stringhe sono sequenze casuali di bit, lunghe al più 32, prive di qualunque significato per una macchina reale: il sito non contiene virus, non legge file e non è uno strumento di sicurezza. I numeri casuali provengono da un generatore riproducibile, inadatto a usi crittografici.',
      'The programs describe abstract systems. The strings are random sequences of bits, at most 32 long, with no meaning for a real machine: the site contains no viruses, reads no files and is not a security tool. The random numbers come from a reproducible generator, unsuitable for cryptographic use.',
    )}</p>
${h2('dati')}
    <p>${both(
      'Il sito non raccoglie dati e non usa cookie. Nel browser restano la scelta del tema, il livello di lettura, le figure conservate, le sfide risolte e le vittorie nel duello di Ludus Vitae, la partita in corso, i sigilli e i suoni di Coabitanti, gli esperimenti compiuti su Insula Nova e una copia dei file del sito, che ne permette l’uso senza rete.',
      'The site collects no data and uses no cookies. The browser keeps the choice of the theme, the reading level, the figures kept, the challenges solved and the duels won in Ludus Vitae, the match in progress, the seals and the sounds of Cohabitants, the experiments completed on Insula Nova, and a copy of the files of the site, which allows its use without a network.',
    )}</p>
${h2('ripresi')}
    <ul>
      <li><a href="https://marzione00.github.io/Ars_Programmandi/">Ars Programmandi</a>, <a href="https://marzione00.github.io/Ars_Computandi_Quantica/">Ars Computandi Quantica</a> ${both('e', 'and')} <a href="https://marzione00.github.io/Ars_Inferendi/">Ars Inferendi</a>, Marzio De Corato, ${OWN}.</li>
      <li><a href="https://marzione00.github.io/Archittetura_PUB_/">SistemiLab</a>, Marzio De Corato ${both('e', 'and')} Danilo Bruschi, ${OWN}.</li>
      <li>Chakra Petch ${both('e', 'and')} IBM Plex, SIL Open Font License 1.1.</li>
    </ul>
${h2('garanzie')}
    <p>${both('Il materiale è fornito senza garanzie, nei limiti previsti dalla licenza.', 'The material is provided without warranties, within the limits of the licence.')}</p>
    <p>${both('versione', 'version')} ${version}</p>
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${both('Licenza e crediti', 'Licence and credits')} · ${NAME}`,
      description: both(`Licenza, fonti e limiti di ${NAME}.`, `Licence, sources and limits of ${NAME}.`),
      styles: ['common/page', 'home/credits'],
      script: 'common/theme-page',
      current: 'credits',
      main,
    }),
  ];
}
