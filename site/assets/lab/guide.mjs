// The guide: how to use the workshop, the language, the table of the functions.
import { button, el, markup } from '../common/dom.mjs';
import { LANG, it } from '../common/i18n.mjs';
import { FUNCTIONS } from '../system/functions.mjs';

const FILE = `../../content/${LANG}/guida.md`;
export async function showGuide(host, insert) {
  const answer = await fetch(new URL(FILE, import.meta.url));
  const text = answer.ok ? await answer.text() : '';
  const rows = Object.entries(FUNCTIONS).map(([name, { example, does }]) =>
    el(
      'tr',
      {},
      el('th', { scope: 'row' }, example),
      el('td', {}, does),
      el(
        'td',
        {},
        button(it`Inserisci`, () => insert(`show ${example};`), {
          class: 'small',
          'aria-label': it`Inserisci ${name}`,
        }),
      ),
    ),
  );
  host.replaceChildren(
    el('h2', {}, it`Guida`),
    el('div', { class: 'prose guide' }, [...markup(text).childNodes]),
    el(
      'div',
      { class: 'wide', tabindex: '0' },
      el('table', { class: 'data functions' }, el('caption', {}, it`Le funzioni`), el('tbody', {}, rows)),
    ),
  );
}
