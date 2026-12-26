// The panels on the left of the workshop: the programs of a chapter and its exercises.
import { button, el, markup } from '../common/dom.mjs';
import { LANG, it } from '../common/i18n.mjs';
import { check } from '../book/check.mjs';
import { titleOf } from '../book/chapters.mjs';
import { program } from '../book/program.mjs';
import { blocksOf, readChapter } from '../book/read.mjs';

const CONTENT = new URL(`../../content/${LANG}/chapters/`, import.meta.url);
const fileOf = ({ number, path }) => `${String(number).padStart(2, '0')}-${path}.md`;

/** open(text, options) puts a program in the editor; text() is what the editor holds; exercise(one) begins one. */
export async function shelf(chapter, { examples, exercises, open, text, exercise }) {
  const answer = await fetch(new URL(fileOf(chapter), CONTENT));
  if (!answer.ok) throw Error(it`Il testo non è disponibile.`);
  const book = readChapter(await answer.text());
  const head = [
    el('p', { class: 'eyebrow' }, it`Capitolo ${chapter.number}`),
    el('h2', {}, titleOf(chapter)),
    el('p', {}, el('a', { class: 'button', href: `${chapter.path}/` }, it`Leggi il capitolo`)),
  ];
  examples.replaceChildren(
    ...head,
    ...blocksOf(book, 'bench').map(({ title, text: source, view }) =>
      el(
        'section',
        { class: 'example' },
        el('h3', {}, title),
        program(source),
        el(
          'div',
          { class: 'tools' },
          button(it`Esegui`, () => open(source, { view }), { class: 'primary' }),
          button(it`Al rallentatore`, () => open(source, { view, watch: true })),
        ),
      ),
    ),
  );
  const tasks = blocksOf(book, 'exercise').filter(one => one.start);
  const begin = new Map();
  exercises.replaceChildren(
    el('p', { class: 'eyebrow' }, it`Capitolo ${chapter.number}`),
    el('h2', {}, it`Esercizi`),
    ...tasks.map(task => {
      const { node, start } = card(task, { open, text, exercise });
      begin.set(task.id, start);
      return node;
    }),
  );
  return { begin: id => begin.get(id)?.(), first: blocksOf(book, 'bench') };
}
function card(task, { open, text, exercise }) {
  const result = el('div', { class: 'check-result', role: 'status' });
  const hints = el('ol', { class: 'hints' });
  const answer = el('div');
  const verify = () => {
    const { passed, message } = check(text(), task);
    result.replaceChildren(el('p', { class: passed ? 'passed' : 'failed' }, message));
  };
  const start = () => {
    exercise(verify);
    open(task.start, { focus: true });
    result.replaceChildren();
  };
  const hint = button(it`Suggerimento`, () => {
    hints.append(el('li', {}, [...markup(task.hints[hints.children.length]).childNodes]));
    hint.disabled = hints.children.length === task.hints.length;
  });
  const solution = button(it`Mostra la soluzione`, () => {
    const hidden = !answer.children.length;
    if (hidden) answer.append(program(task.solution));
    else answer.replaceChildren();
    solution.textContent = hidden ? it`Nascondi la soluzione` : it`Mostra la soluzione`;
  });
  const node = el(
    'section',
    { class: 'exercise', id: task.id },
    el('h3', { tabindex: '-1' }, task.title),
    [...markup(task.text).childNodes],
    hints,
    answer,
    el(
      'div',
      { class: 'tools' },
      button(it`Comincia`, start, { class: 'primary' }),
      button(it`Verifica`, verify),
      hint,
      solution,
    ),
    result,
  );
  return {
    node,
    start: () => {
      start();
      node.scrollIntoView();
    },
  };
}
