// What every page has: the policy, the style sheets, the header, the signature. The two languages stand side by side,
// as both('testo', 'text'); a page is written in the language that tools/dom.mjs has prepared.
import { EN, LANG, both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS, PARTS, titleOf } from '../../site/assets/chapters/chapters.mjs';
import { importMap } from './modules.mjs';

export const NAME = 'Ars Cybernetica';
export const SUBTITLE = both(
  'Regolazione, immunità e teoria di Gaia',
  'Regulation, immunity and Gaia theory',
);
export const SITE = 'https://marzione00.github.io/Ars_Cybernetica/';
export const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
// The import map is the only text of the page that is a script: the policy admits it by its fingerprint, which is written
// by tools/verify_release.py together with the others.
const POLICY =
  "default-src 'none'; script-src 'self' 'sha256-'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types default";
export const escape = text =>
  String(text).replace(/[&<>"]/g, one => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[one]);

export const ROMAN = ['I', 'II', 'III', 'IV', 'V']; // the parts
/** What «write» makes of each part with its chapters, one after the other. */
export const byPart = write =>
  PARTS.map((part, i) =>
    write(
      part,
      CHAPTERS.filter(one => one.part === i),
    ),
  ).join('\n');

/** A list of the header, which opens under it. inside: the page that is read belongs to the list. */
const folding = (id, name, inside, rows) => `      <details class="chapters" id="${id}">
        <summary${inside ? ' class="inside"' : ''}>${name}</summary>
        <div>
${rows}
        </div>
      </details>`;
function chapterList(where, current) {
  const row = one => {
    const title = `<span>${one.number}</span> ${escape(titleOf(one))}`;
    const here = one.path === current ? ' aria-current="page"' : '';
    return `            <li><a href="${where.home}${one.path}/"${here}>${title}</a></li>`;
  };
  const part = ({ name }, chapters) => `          <p>${escape(name)}</p>
          <ul>
${chapters.map(row).join('\n')}
          </ul>`;
  const inside = CHAPTERS.some(one => one.path === current);
  return folding('chapters', both('Capitoli', 'Chapters'), inside, byPart(part));
}
/**
 * The pages where one plays with a model: their name in the script of the page, their files, their symbol, their title.
 * One that fills the whole window has rooms too, each with its own name, files and title.
 */
export const LABS = [
  {
    name: 'life',
    files: ['gioco-della-vita.html', 'game-of-life.html'],
    symbol: 'selciato',
    title: 'Ludus Vitae',
    about: both(
      'Sulle colonne di Themis, in rilievo, il gioco della vita. Vi si trovano sessanta sfide in sei regioni, una sfida nuova ogni giorno, un duello a due colori, l’atlante di tutte le regole.',
      'On the columns of Themis, in relief, the game of life. There are sixty challenges in six regions, a new challenge every day, a duel in two colours, the atlas of all the rules.',
    ),
    rooms: [
      {
        name: 'atlas',
        files: ['atlante-delle-regole.html', 'atlas-of-rules.html'],
        title: both('Atlante delle regole', 'Atlas of the rules'),
        short: both('Atlante', 'Atlas'),
      },
      {
        name: 'museum',
        files: ['museo-dei-periodi.html', 'museum-of-periods.html'],
        title: both('Museo dei periodi', 'Museum of the periods'),
        short: both('Museo', 'Museum'),
      },
      {
        name: 'duel',
        files: ['duello.html', 'duel.html'],
        title: both('Il duello', 'The duel'),
        short: both('Duello', 'Duel'),
      },
    ],
  },
  {
    name: 'lamps',
    files: ['lampade.html', 'lamps.html'],
    symbol: 'lampade',
    title: both('Le lampade di Kauffman', 'Kauffman’s lamps'),
    about: both(
      'Una rete di lampade che si guardano l’una l’altra. Si accendono con le dita, e la rete trova da sé la propria figura.',
      'A network of lamps that watch one another. Light them with a finger, and the network finds its own pattern.',
    ),
  },
  {
    name: 'insula',
    files: ['isola.html', 'island.html'],
    symbol: 'insula',
    title: 'Insula Nova',
    about: both(
      'Un’isola in rilievo, sulla quale il lettore introduce o toglie una specie. Vi si ripetono otto esperimenti celebri dell’ecologia, da Krakatoa alla stella di Paine, con un’isola di controllo per il confronto.',
      'An island in relief, on which the reader introduces or takes away a species. Eight famous experiments of ecology are made again there, from Krakatoa to the starfish of Paine, with a control island for comparison.',
    ),
  },
  {
    name: 'planet',
    files: ['pianeta.html', 'planet.html'],
    symbol: 'pianeta',
    title: both('Laboratorio planetario', 'Planetary laboratory'),
    about: both(
      'Vulcani, rocce, ghiaccio, microbi e margherite. Quanto a lungo un pianeta resti abitabile dipende da chi vi si trova, e da quando.',
      'Volcanoes, rocks, ice, microbes and daisies. For how long a planet remains habitable depends on who is found there, and when.',
    ),
  },
  {
    name: 'game',
    files: ['gioco.html', 'game.html'],
    symbol: 'coabitanti',
    title: both('Coabitanti', 'Cohabitants'),
    about: both(
      'Sei specie si contendono i territori di Themis, e respirano la stessa aria. Se il clima si guasta perdono tutte. È un gioco in rilievo, da una a quattro persone allo stesso schermo.',
      'Six species contend for the territories of Themis, and breathe the same air. If the climate is ruined they all lose. It is a game in relief, for one to four people at the same screen.',
    ),
  },
];
export const labAddress = (where, { files }) => where.home + both(...files);
function labList(where, current) {
  const all = LABS.flatMap(one => [one, ...(one.rooms ?? [])]);
  const rows = all.map(one => {
    const here = one.name === current ? ' aria-current="page"' : '';
    const inner = LABS.includes(one) ? '' : ' class="room"';
    return `            <li${inner}><a href="${labAddress(where, one)}"${here}>${one.title}</a></li>`;
  });
  return folding(
    'labs',
    both('Laboratori', 'Laboratories'),
    all.some(({ name }) => name === current),
    `          <ul>\n${rows.join('\n')}\n          </ul>`,
  );
}
/** Where a page stands: its path in Italian and in English, and the way back to the root of the site. */
export function place(italian, english) {
  const path = EN ? 'en/' + english : italian;
  const root = '../'.repeat(path.split('/').length - 1);
  // From the folder of a page to that of the same page in the other language.
  const other = root + (EN ? italian : 'en/' + english);
  const clean = address => address.replace(/index\.html$/, '') || './';
  return {
    file: path || 'index.html',
    root,
    home: clean(root + (EN ? 'en/' : '')) || './',
    other: clean(other),
    italian: clean(EN ? root + italian : italian.split('/').at(-1)),
    english: clean(EN ? english.split('/').at(-1) : root + 'en/' + english),
  };
}
export const labLink = (where, query = '') => `${where.home}lab.html${query}`;
/** The two pages of the lexicon; an entry of it is a point of the page. */
export const LEXICON = ['lessico.html', 'lexicon.html'];
export const lexiconLink = (where, id = '') => where.home + both(...LEXICON) + (id && '#' + id);
export const creditsLink = where => where.home + both('crediti.html', 'credits.html');

/**
 * A page. part: the part, from 0, for the background; styles and script: paths under assets/, without their
 * extension; figures: the names of those it shows; bar: what stands at the foot of a narrow screen.
 */
export function page({
  where,
  title,
  description,
  styles,
  script,
  figures = [],
  background = true,
  part = 1,
  current,
  main,
  bar = '',
}) {
  const assets = where.root + 'assets/';
  const [forge, lexicon, credits] = [
    [labLink(where), both('Fucina', 'Forge'), 'lab'],
    [lexiconLink(where), both('Lessico', 'Lexicon'), 'lexicon'],
    [creditsLink(where), both('Crediti', 'Credits'), 'credits'],
  ];
  const link = ([href, text, name]) =>
    `      <a href="${href}"${name === current ? ' aria-current="page"' : ''}>${escape(text)}</a>`;
  return `<!doctype html>
<html lang="${LANG}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${POLICY}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta name="author" content="Marzio De Corato">
  <meta name="theme-color" content="#090b0a">
  <meta name="color-scheme" content="dark light">
  <meta name="description" content="${escape(description)}">
  <title>${escape(title)}</title>
  <link rel="license" href="${LICENCE}">
  <link rel="alternate" hreflang="it" href="${where.italian}">
  <link rel="alternate" hreflang="en" href="${where.english}">
  <link rel="manifest" href="${where.home}manifest.webmanifest">
  <link rel="icon" href="${assets}images/mark.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${assets}images/icon-192.png">
  <script src="${assets}common/guard.js"></script>
  <script src="${assets}common/theme.js"></script>
${['common/fonts', 'common/theme', 'common/signature', ...styles].map(one => `  <link rel="stylesheet" href="${assets}${one}.css">`).join('\n')}
  ${importMap(where.root, background ? [script, 'common/background'] : [script], figures)}
  <script type="module" src="${assets}${script}.mjs"></script>${
    background
      ? `\n  <script type="module" src="${assets}common/background.mjs" data-part="${part + 1}"></script>`
      : ''
  }
</head>
<body>
  <a class="skip" href="#testo">${both('Vai al testo', 'Skip to the text')}</a>
  <header class="top">
    <a class="brand" href="${where.home}"${current === 'home' ? ' aria-current="page"' : ''}>
      <img src="${assets}images/mark.svg" width="32" height="32" alt="">
      <span>Ars <strong>Cybernetica</strong></span>
    </a>
    <nav class="modules" aria-label="${both('Pagine', 'Pages')}">
${chapterList(where, current)}
${link(forge)}
${labList(where, current)}
${link(lexicon)}
${link(credits)}
    </nav>
    <a class="tongue" id="tongue" href="${where.other}" hreflang="${both('en', 'it')}" lang="${both('en', 'it')}" title="${both('English', 'Italiano')}">${both('EN', 'IT')}</a>
    <button type="button" id="theme" class="quiet">${both('Tema chiaro', 'Light theme')}</button>
  </header>
${main}
  <footer class="signature">
    <div>
      <p><strong>Marzio De Corato</strong> · ${both('Licenza', 'Licence')} <a rel="license" href="${LICENCE}deed.${LANG}">CC BY-NC-SA 4.0</a></p>
      <nav aria-label="${both('Informazioni sul sito', 'About the site')}">
        <a href="${creditsLink(where)}">${both('Licenza e crediti', 'Licence and credits')}</a>
        <a href="https://github.com/marzione00/Ars_Cybernetica">${both('Codice del sito', 'Source code')}</a>
      </nav>
    </div>
  </footer>
${bar}  <noscript>
    <p class="notice">${both('Il testo si legge anche senza JavaScript, che serve per le figure animate, i banchi di prova e la fucina.', 'The text can be read without JavaScript, which is needed for the animated figures, the benches and the forge.')}</p>
  </noscript>
</body>
</html>
`;
}
