// What every page has: the policy, the style sheets, the header, the signature. The two languages stand side by side,
// as both('testo', 'text'); a page is written in the language that tools/dom.mjs has prepared.
import { EN, LANG, both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS, PARTS, titleOf } from '../../site/assets/book/chapters.mjs';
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

/** What «write» makes of each part of the book with its chapters, one after the other. */
export const byPart = write =>
  PARTS.map((part, i) =>
    write(
      part,
      CHAPTERS.filter(one => one.part === i),
    ),
  ).join('\n');

/** The list of the chapters in the header; those that are not ready are announced without a link. */
function chapterList(where, current) {
  const row = one => {
    const title = `<span>${one.number}</span> ${escape(titleOf(one))}`;
    if (!one.ready) return `            <li>${title}</li>`;
    const here = one.path === current ? ' aria-current="page"' : '';
    return `            <li><a href="${where.home}${one.path}/"${here}>${title}</a></li>`;
  };
  const part = ({ name }, chapters) => `          <p>${escape(name)}</p>
          <ul>
${chapters.map(row).join('\n')}
          </ul>`;
  const inside = CHAPTERS.some(one => one.path === current);
  return `      <details class="chapters" id="chapters">
        <summary${inside ? ' class="inside"' : ''}>${both('Capitoli', 'Chapters')}</summary>
        <div>
${byPart(part)}
        </div>
      </details>`;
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
export const planetLink = where => where.home + both('pianeta.html', 'planet.html');
export const gameLink = where => where.home + both('gioco.html', 'game.html');
export const creditsLink = where => where.home + both('crediti.html', 'credits.html');

/** A page. part: the part of the book, from 0, for the background. styles and script are paths under assets/, without their extension; figures are the names of those it shows. */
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
  const nav = [
    [labLink(where), both('Officina', 'Workshop'), 'lab'],
    [planetLink(where), both('Pianeta', 'Planet'), 'planet'],
    [gameLink(where), both('Gioco', 'Game'), 'game'],
    [creditsLink(where), both('Crediti', 'Credits'), 'credits'],
  ];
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
  ${importMap(where.root, script, figures)}
  <script type="module" src="${assets}${script}.mjs"></script>${
    background
      ? `\n  <script defer src="${assets}common/background.js" data-parte="${part + 1}"></script>`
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
${nav
  .map(
    ([href, text, name]) =>
      `      <a href="${href}"${name === current ? ' aria-current="page"' : ''}>${escape(text)}</a>`,
  )
  .join('\n')}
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
    <p class="notice">${both('Il testo si legge anche senza JavaScript, che serve per le figure animate, i banchi di prova e l’officina.', 'The text can be read without JavaScript, which is needed for the animated figures, the benches and the workshop.')}</p>
  </noscript>
</body>
</html>
`;
}
