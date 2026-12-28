// What the pages that fill the window with a scene have in common, and the rooms that go with them. As in the other
// laboratories the moving parts are made in the browser, and the text can be read without them.
import { both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS } from '../../site/assets/chapters/chapters.mjs';
import { LABS, NAME, labAddress, page, place } from './frame.mjs';

export const SILENT = both('La parte animata richiede JavaScript.', 'The animated part requires JavaScript.');
export const labOf = name => LABS.find(one => one.name === name);

/** The way from a room of a unit to the others. */
export const rooms = (where, unit, current) =>
  `<nav class="rooms" aria-label="${unit.title}">${[
    { ...unit, short: both('L’isola', 'The island') },
    ...(unit.rooms ?? []),
  ]
    .map(one => {
      const here = one.name === current ? ' aria-current="page"' : '';
      return `<a href="${labAddress(where, one)}"${here}>${one.short}</a>`;
    })
    .join('')}</nav>`;
/** The way to a chapter; capital: at the beginning of a sentence. */
export const chapterOf = where => (path, capital) => {
  const { number } = CHAPTERS.find(one => one.path === path);
  const word = both('capitolo', capital ? 'Chapter' : 'chapter');
  return `<a href="${where.home}${path}/">${word} ${number}</a>`;
};
export const paragraphs = list => list.map(text => `    <p>${text}</p>`).join('\n');
/** Sections of a text: [title, paragraphs, what follows them]. */
export const sections = list =>
  list.map(([title, texts, more = '']) => `      <h2>${title}</h2>\n${paragraphs(texts)}${more}`).join('\n');

/** The page of a scene. name: that of LABS; own: its style sheets, after the first; text: given the function that writes the way to a chapter, what stands under
 *  the scene. */
export function scenePage({ name, lead, text, description, styles, own = [] }) {
  const lab = labOf(name);
  const where = place(...lab.files);
  const main = `  <main class="unit" id="testo">
    <section class="scene" id="${name}" aria-labelledby="name">
      <div class="titles">
        <h1 id="name">${lab.title}</h1>
        ${lab.rooms ? rooms(where, lab, name) : ''}
      </div>
      <div id="${name}-parts"><p>${SILENT}</p></div>
    </section>
    <div class="page play">
      <p class="lead">${lead}</p>
${text(chapterOf(where))}
    </div>
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${lab.title} · ${NAME}`,
      description,
      styles: ['common/page', ...styles, 'play/play', 'play/scene', `${name}/${name}`, ...own],
      script: name + '/main',
      background: false,
      current: name,
      main,
    }),
  ];
}
