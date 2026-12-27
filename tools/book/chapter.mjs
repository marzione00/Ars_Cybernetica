// The page of a chapter: the manuscript with its figures drawn, its programs run and their results in place.
import { readFileSync } from 'node:fs';
import { LANG, both } from '../../site/assets/common/i18n.mjs';
import { el, svg } from '../../site/assets/common/dom.mjs';
import { markdownMarkup } from '../../site/assets/common/markdown.mjs';
import { CHAPTERS, PARTS, titleOf } from '../../site/assets/book/chapters.mjs';
import { program } from '../../site/assets/book/program.mjs';
import { blocksOf, readChapter } from '../../site/assets/book/read.mjs';
import { drawn } from '../../site/assets/figures/index.mjs';
import { grid, reasons } from '../../site/assets/machine/repertoire.mjs';
import { chart, states } from '../../site/assets/machine/map.mjs';
import { atEnd as lampsOf, isLamps } from '../../site/assets/machine/lamps.mjs';
import { atEnd as gardenOf, isGarden } from '../../site/assets/machine/garden.mjs';
import { atEnd as worldsOf, isWorlds } from '../../site/assets/machine/worlds.mjs';
import { atEnd as searchOf, isSearch } from '../../site/assets/machine/needles.mjs';
import { atEnd as serviceOf, isService } from '../../site/assets/machine/office.mjs';
import { atEnd as raceOf, isRace } from '../../site/assets/machine/race.mjs';
import { legend, curves } from '../../site/assets/machine/time.mjs';
import { table } from '../../site/assets/machine/results.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { run } from '../../site/assets/system/run.mjs';
import { LABS, NAME, escape, labAddress, labLink, page, place } from './frame.mjs';

const CONTENT = new URL(`../../site/content/${LANG}/chapters/`, import.meta.url);
export const manuscript = ({ number, path }) =>
  readChapter(readFileSync(new URL(`${String(number).padStart(2, '0')}-${path}.md`, CONTENT), 'utf8'));

/** The Markdown of the chapters, with what a page needs: formulas that scroll, tables in a frame. */
export const prose = text =>
  markdownMarkup(text)
    .replaceAll('<p class="formula">', '<p class="formula" tabindex="0">')
    .replace(/(<p class="formula"[^>]*>\s*<math)/g, '$1 display="block"')
    .replace(/<table[\s\S]*?<\/table>/g, whole => `<div class="wide" tabindex="0">${whole}</div>`);
/** A caption or a title: the same marks, without the paragraph. */
const inline = text => prose(text).replace(/^\s*<p>|<\/p>\s*$/g, '');

/** The drawing of a figure, at its last moment. */
export async function drawing(name) {
  const { scene, steps, show } = await drawn(name);
  if (steps) show(steps.length - 1, 1); // without JavaScript, and on paper, the figure stands at its last moment
  return scene.frame().toString();
}
/** The course of the states of a system, without its controls. */
function courseOf(result, duration) {
  const { plane, lines, path } = curves(result, duration);
  const frame = { class: 'plot', viewBox: `0 0 ${plane.width} ${plane.height}`, 'aria-hidden': 'true' };
  const drawnLines = lines.map(({ hue, points }) => svg('path', { class: `curve ${hue}`, d: path(points) }));
  return el('figure', { class: 'chart' }, svg('svg', frame, plane.node, drawnLines), legend(result.names));
}
/** Some of the strings of a comparison, with the bits for which they were recognised. */
function stringsOf(test) {
  const { strings, detectors, found } = test;
  const about = y => {
    const { first } = found[y];
    return {
      places: first < 0 ? [] : reasons(test, detectors.items[first], strings.items[y], strings.length),
    };
  };
  return el('div', { class: 'repertoire' }, grid(strings, { most: 12, about }));
}
/** The last network of a program, at the end of what happened there. */
function mapOf(value) {
  const [network, outbreak] = value.network ? [value.network, value] : [value, null];
  const { node, at } = chart(network, outbreak);
  if (outbreak) at(outbreak.end);
  return el('figure', { class: 'chart' }, node, outbreak && states(network));
}
/** The drawing that says most about a result. */
function pictureOf(result, duration) {
  const [test] = result.tests;
  if (result.names.length) return courseOf(result, duration);
  if (result.drawn.length) {
    const { value } = result.drawn.at(-1);
    if (isService(value)) return serviceOf(value);
    if (isSearch(value)) return searchOf(value);
    if (isLamps(value)) return lampsOf(value);
    if (isWorlds(value)) return worldsOf(value);
    if (isGarden(value)) return gardenOf(value);
    return isRace(value) ? raceOf(value) : mapOf(value);
  }
  return test ? stringsOf(test) : '';
}
/** What a program gives, for who reads without running it. */
function outcome(text) {
  const system = compile(text);
  const result = run(system);
  const rows = result.shown.map(({ label, value, item }) => ({
    label,
    share: item.share,
    mean: value,
    least: value,
    most: value,
  }));
  return `${pictureOf(result, system.duration)}${table(rows, both('Valori mostrati', 'Values shown'))}`;
}
const PARTS_IN_ROMAN = ['I', 'II', 'III', 'IV'];

/** The blocks of a section as markup, each kind with its own writer; the figures are numbered as they come. */
function writers(number, lab, where) {
  let figures = 0;
  return {
    text: ({ text }) => prose(text),
    async figure({ name, text }) {
      const place = `${number}.${++figures}`;
      return `<figure class="figure" id="fig-${place.replace('.', '-')}" data-figure="${name}">
<div class="stage" tabindex="0">${await drawing(name)}</div>
<figcaption><b>Fig. ${place}</b> ${inline(text)}</figcaption>
</figure>`;
    },
    lab({ name, text }) {
      const one = LABS.find(lab => lab.name === name);
      return `<section class="to-lab">
<svg class="symbol" width="58" height="58" aria-hidden="true"><use href="${where.root}assets/images/symbols.svg#${one.symbol}"/></svg>
<div><p class="eyebrow">${both('Laboratorio', 'Laboratory')}</p>
<h3><a href="${labAddress(where, one)}">${one.title}</a></h3>
<p>${inline(text)}</p></div>
</section>`;
    },
    detail: ({
      depth,
      title,
      text,
    }) => `<details class="detail" data-depth="${depth}"${depth === 2 ? ' open' : ''}>
<summary><span>${depth === 2 ? both('Calcolo', 'Calculation') : both('Dimostrazione', 'Proof')}</span> ${escape(title)}</summary>
<div>${prose(text)}</div>
</details>`,
    bench: ({
      name,
      title,
      view,
      text,
    }) => `<section class="bench" id="banco-${name}" data-view="${view ?? ''}" aria-label="${escape(title)}">
<header><p class="eyebrow c">${both('Banco di prova', 'Bench')}</p><h3>${escape(title)}</h3></header>
<div class="still">${outcome(text)}</div>
<details class="source"><summary>${both('Il programma', 'The program')}</summary>
${program(text)
  .toString()
  .replace('class="explained"', `class="explained" data-program="${escape(text)}"`)}
<p class="tools"><a class="button" href="${lab(`${both('banco', 'bench')}=${name}`)}">${both('Modificalo nell’officina', 'Change it in the workshop')}</a></p>
</details>
</section>`,
    exercise: one => exercise(one, lab),
  };
}
async function sectionMarkup({ id, title, blocks }, write) {
  const inside = [];
  for (const block of blocks) inside.push(await write[block.kind](block));
  return `<section id="${id}">
<h2>${inline(title)}</h2>
${inside.join('\n')}
</section>`;
}
const opening = ({ number, part, title }, book, cover, workshop) => `    <header class="opening">
      <div>
        <p class="eyebrow">${both('Parte', 'Part')} ${PARTS_IN_ROMAN[part]} · ${escape(PARTS[part].name)} / ${both('Capitolo', 'Chapter')} ${number}</p>
        <h1>${escape(title[0])} <em>${escape(title[1])}</em></h1>
        <p class="ask">${inline(book.sottotitolo)}</p>
        <p class="lead">${inline(book.apertura)}</p>
        <p class="tools"><a class="button primary" href="#testo">${both('Inizia a leggere', 'Start reading')}</a> <a class="button" href="${workshop}">${both('Vai all’officina', 'Go to the workshop')}</a></p>
      </div>
      <div class="cover">${cover}</div>
    </header>`;
const aside = ({ sections }) => `      <aside>
        <details class="index" id="index" open>
          <summary>${both('In questo capitolo', 'In this chapter')}</summary>
          <nav aria-label="${both('In questo capitolo', 'In this chapter')}">
${sections.map(({ id, title }) => `            <a href="#${id}">${inline(title)}</a>`).join('\n')}
          </nav>
        </details>
        <div class="preferences">
          <label for="depth">${both('Livello di lettura', 'Reading level')}</label>
          <select id="depth">
            <option value="1">${both('Intuitivo', 'Intuitive')}</option>
            <option value="2" selected>${both('Matematico', 'Mathematical')}</option>
            <option value="3">${both('Avanzato', 'Advanced')}</option>
          </select>
          <p id="depth-note"></p>
          <button type="button" id="print">${both('Stampa il capitolo', 'Print the chapter')}</button>
        </div>
      </aside>`;
/** The way to the chapter that follows; the last one has none. */
function onward(chapter, home) {
  const later = CHAPTERS[CHAPTERS.indexOf(chapter) + 1];
  if (!later) return '';
  const name = escape(titleOf(later));
  return `<p class="onward"><span>${later.ready ? '' : both('In preparazione', 'In preparation')}</span> ${both('Capitolo', 'Chapter')} ${later.number} · ${
    later.ready ? `<a href="${home}${later.path}/">${name}</a>` : name
  }</p>`;
}
export async function chapterPage(chapter) {
  const { number, path } = chapter;
  const where = place(`${path}/index.html`, `${path}/index.html`);
  const book = manuscript(chapter);
  const workshop = labLink(where, `?${both('capitolo', 'chapter')}=${number}`);
  const write = writers(number, query => `${workshop}&amp;${query}`, where);
  const sections = [];
  for (const section of book.sections) sections.push(await sectionMarkup(section, write));
  const main = `  <div id="progress" aria-hidden="true"></div>
  <main class="page book">
${opening(chapter, book, await drawing(book.copertina), workshop)}
    <div class="columns">
${aside(book)}
      <article class="prose" id="testo">
${sections.join('\n')}
${onward(chapter, where.home)}
      </article>
    </div>
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${titleOf(chapter)} · ${NAME}`,
      description: chapter.about,
      styles: ['home/home', 'book/prose', 'figures/figures', 'machine/machine', 'book/book'],
      script: 'book/chapter',
      figures: blocksOf(book, 'figure').map(({ name }) => name),
      part: chapter.part,
      current: path,
      main,
    }),
  ];
}
function exercise(one, lab) {
  const { id, title, text, hints, answer, start } = one;
  return `<section class="exercise" id="${id}">
<p class="eyebrow">${start ? both('Esercizio nell’officina', 'Exercise in the workshop') : both('Esercizio', 'Exercise')}</p>
<h3>${escape(title)}</h3>
${prose(text)}
<ol class="hints">
${hints.map(hint => `<li>${inline(hint)}</li>`).join('\n')}
</ol>
<div class="tools">
${start ? `<a class="button primary" href="${lab(`${both('esercizio', 'exercise')}=${id}`)}">${both('Svolgilo nell’officina', 'Do it in the workshop')}</a>` : ''}<button type="button" class="hint" hidden>${both('Suggerimento', 'Hint')}</button>
</div>
${answer ? `<details class="answer"><summary>${both('Soluzione', 'Solution')}</summary><div>${prose(answer)}</div></details>` : ''}
</section>`;
}
