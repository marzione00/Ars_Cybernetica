// The colours of a program. The words are those of the language: system/words.mjs.
import { el } from '../common/dom.mjs';
import { KEYWORDS } from '../system/compile.mjs';
import { FUNCTIONS } from '../system/functions.mjs';
import { pieces, readable } from '../system/words.mjs';

const NAMES = { comment: 'comment', number: 'number', string: 'string', unknown: 'error' };
function kindOf({ kind, text }) {
  if (kind !== 'name') return NAMES[kind];
  if (KEYWORDS.has(text)) return 'keyword';
  if (Object.hasOwn(FUNCTIONS, text)) return 'function';
  return text === 'pi' ? 'number' : null;
}
const MOST = 9000; // pieces: colouring more of them would hold the page
/** The pieces of the text, those with a colour in an element of their own. */
export function colours(text) {
  if (!readable(text)) return [text];
  const all = pieces(text);
  if (all.length > MOST) return [text];
  return all.map(piece => {
    const kind = kindOf(piece);
    return kind ? el('span', { class: 'k-' + kind }, piece.text) : piece.text;
  });
}
