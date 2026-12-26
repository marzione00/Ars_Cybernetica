// The page of a chapter: the manuscript with its figures drawn, its programs run and their results in place.
import { readFileSync } from 'node:fs';
import { LANG, both } from '../../site/assets/common/i18n.mjs';
import { el, svg } from '../../site/assets/common/dom.mjs';
import { markdownMarkup } from '../../site/assets/common/markdown.mjs';
import { CHAPTERS, PARTS, titleOf } from '../../site/assets/book/chapters.mjs';
import { program } from '../../site/assets/book/program.mjs';
import { readChapter } from '../../site/assets/book/read.mjs';
import { drawn } from '../../site/assets/figures/index.mjs';
import { grid, reasons } from '../../site/assets/machine/repertoire.mjs';
import { legend, curves } from '../../site/assets/machine/time.mjs';
import { table } from '../../site/assets/machine/results.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { run } from '../../site/assets/system/run.mjs';
import { NAME, escape, labLink, page, place } from './frame.mjs';

const CONTENT = new URL(`../../site/content/${LANG}/chapters/`, import.meta.url);
export const manuscript = ({ number, path }) =>
  readChapter(readFileSync(new URL(`${String(number).padStart(2, '0')}-${path}.md`, CONTENT), 'utf8'));

/** The Markdown of the lessons, with what a page needs: formulas that scroll, tables in a frame. */
export const prose = text =>
  markdownMarkup(text)
    .replaceAll('<p class="formula">', '<p class="formula" tabindex="0">')
    .replace(/(<p class="formula"[^>]*>\s*<math)/g, '$1 display="block"')
    .replace(/<table[\s\S]*?<\/table>/g, whole => `<div class="wide" tabindex="0">${whole}</div>`);
/** A caption or a title: the same marks, without the paragraph. */
const inline = text => prose(text).replace(/^\s*<p>|<\/p>\s*$/g, '');

async function drawing(name) {
  const { scene, steps, show } = await drawn(name);
  if (steps) show(steps.length - 1, 1); // without JavaScript, and on paper, the figure stands at its last moment
  return scene.frame().toString();
}
/** What a program gives, for who reads without running it. */
function outcome(text) {
  const system = compile(text);
  const result = run(system);
  const test = result.tests[0];
  const picture = result.names.length
    ? (() => {
        const { plane, lines, path } = curves(result, system.duration);
        return el(
          'figure',
          { class: 'chart' },
          svg(
            'svg',
            { class: 'plot', viewBox: `0 0 ${plane.width} ${plane.height}`, 'aria-hidden': 'true' },
            plane.node,
            lines.map(({ hue, points }) => svg('path', { class: `curve ${hue}`, d: path(points) })),
          ),
          legend(result.names),
        );
      })()
    : test
      ? el(
          'div',
          { class: 'repertoire' },
          grid(test.strings, {
            most: 12,
            about: y => {
              const { first } = test.found[y];
              const { strings, detectors } = test;
              return {
                places:
                  first < 0 ? [] : reasons(test, detectors.items[first], strings.items[y], strings.length),
              };
            },
          }),
        )
      : '';
  const rows = result.shown.map(({ label, value, item }) => ({
    label,
    share: item.share,
    mean: value,
    least: value,
    most: value,
  }));
  return `${picture}${table(rows, both('Valori mostrati', 'Values shown'))}`;
}
export async function chapterPage(chapter) {
  const { number, path, part, title } = chapter;
  const where = place(`${path}/index.html`, `${path}/index.html`);
  const book = manuscript(chapter);
  let figures = 0;
  const lab = query => labLink(where, `?${both('capitolo', 'chapter')}=${number}&amp;${query}`);
  const block = async one => {
    if (one.kind === 'text') return prose(one.text);
    if (one.kind === 'figure')
      return `<figure class="figure" id="fig-${number}-${++figures}" data-figure="${one.name}">
<div class="stage" tabindex="0">${await drawing(one.name)}</div>
<figcaption><b>Fig. ${number}.${figures}</b> ${inline(one.text)}</figcaption>
</figure>`;
    if (one.kind === 'detail')
      return `<details class="detail" data-depth="${one.depth}"${one.depth === 2 ? ' open' : ''}>
<summary><span>${one.depth === 2 ? both('Calcolo', 'Calculation') : both('Dimostrazione', 'Proof')}</span> ${escape(one.title)}</summary>
<div>${prose(one.text)}</div>
</details>`;
    if (one.kind === 'bench')
      return `<section class="bench" id="banco-${one.name}" data-view="${one.view ?? ''}" aria-label="${escape(one.title)}">
<header><p class="eyebrow c">${both('Banco di prova', 'Bench')}</p><h3>${escape(one.title)}</h3></header>
<div class="still">${outcome(one.text)}</div>
<details class="source"><summary>${both('Il programma', 'The program')}</summary>
${program(one.text)
  .toString()
  .replace('class="explained"', `class="explained" data-program="${escape(one.text)}"`)}
<p class="tools"><a class="button" href="${lab(`${both('banco', 'bench')}=${one.name}`)}">${both('Modificalo nell’officina', 'Change it in the workshop')}</a></p>
</details>
</section>`;
    return exercise(one, lab);
  };
  const sections = [];
  for (const { id, title: name, blocks } of book.sections) {
    const inside = [];
    for (const one of blocks) inside.push(await block(one));
    sections.push(`<section id="${id}">
<h2>${inline(name)}</h2>
${inside.join('\n')}
</section>`);
  }
  const later = CHAPTERS[CHAPTERS.indexOf(chapter) + 1];
  const main = `  <div id="progress" aria-hidden="true"></div>
  <main class="page book">
    <header class="opening">
      <div>
        <p class="eyebrow">${both('Parte', 'Part')} ${['I', 'II', 'III', 'IV'][part]} · ${escape(PARTS[part].name)} / ${both('Capitolo', 'Chapter')} ${number}</p>
        <h1>${escape(title[0])} <em>${escape(title[1])}</em></h1>
        <p class="ask">${inline(book.sottotitolo)}</p>
        <p class="lead">${inline(book.apertura)}</p>
        <p class="tools"><a class="button primary" href="#testo">${both('Inizia a leggere', 'Start reading')}</a> <a class="button" href="${labLink(where, `?${both('capitolo', 'chapter')}=${number}`)}">${both('Vai all’officina', 'Go to the workshop')}</a></p>
      </div>
      <div class="cover">${await drawing(book.copertina)}</div>
    </header>
    <div class="columns">
      <aside>
        <details class="index" id="index" open>
          <summary>${both('In questo capitolo', 'In this chapter')}</summary>
          <nav aria-label="${both('In questo capitolo', 'In this chapter')}">
${book.sections.map(({ id, title: name }) => `            <a href="#${id}">${inline(name)}</a>`).join('\n')}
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
      </aside>
      <article class="prose" id="testo">
${sections.join('\n')}
<p class="onward"><span>${later.ready ? '' : both('In preparazione', 'In preparation')}</span> ${both('Capitolo', 'Chapter')} ${later.number} · ${
    later.ready
      ? `<a href="${where.home}${later.path}/">${escape(titleOf(later))}</a>`
      : escape(titleOf(later))
  }</p>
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
