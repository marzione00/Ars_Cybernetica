// A program with its comments as text beside the lines they explain.
import { el } from '../common/dom.mjs';
import { colours } from './colours.mjs';
import { explained } from './notes.mjs';

export const program = text =>
  el(
    'div',
    { class: 'explained' },
    explained(text).map(({ notes, code }) =>
      el(
        'div',
        { class: code.length ? 'line' : 'line whole' },
        notes.length ? el('div', { class: 'note' }, el('p', {}, notes.join(' '))) : null,
        code.length ? el('pre', { tabindex: '0' }, el('code', {}, colours(code.join('\n')))) : null,
      ),
    ),
  );
