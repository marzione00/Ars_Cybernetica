// From the text of a program to its words. The editor uses the same words to colour the text.
import { it } from '../common/i18n.mjs';

export class ProgramError extends Error {
  constructor(message, line, hint = '') {
    super(message);
    this.name = 'ProgramError';
    this.line = line;
    this.hint = hint;
  }
}
const LONGEST = 40000; // characters: far more than a program needs
/** Whether a text is short enough to be a program: a longer one is neither read nor coloured. */
export const readable = text => text.length <= LONGEST;
const WORD =
  /(\s+)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("[^"\n]*")|(\d+\.\d*(?:[eE][+-]?\d+)?|\.\d+|\d+(?:[eE][+-]?\d+)?)|([\p{L}_][\p{L}\p{N}_]*)|(<=|>=|==|!=|\.\.|[-+*/^()=;,'<>])/uy;
const KINDS = ['space', 'comment', 'string', 'number', 'name', 'sign'];

/** Every piece of the text, with its kind; an unknown character has the kind «unknown». */
export function pieces(text) {
  const out = [];
  let at = 0;
  while (at < text.length) {
    WORD.lastIndex = at;
    const found = WORD.exec(text);
    if (!found) {
      out.push({ kind: 'unknown', text: text[at], at });
      at++;
      continue;
    }
    // «0..2» is a range: the point after the first number belongs to the sign.
    const whole = /^\d+\.$/.test(found[0]) && text[at + found[0].length] === '.';
    const piece = whole ? found[0].slice(0, -1) : found[0];
    out.push({ kind: KINDS[found.slice(1).findIndex(part => part !== undefined)], text: piece, at });
    at += piece.length;
  }
  return out;
}
/** The words in order, each with its line, without spaces and comments. */
export function words(text) {
  if (!readable(text)) throw new ProgramError(it`Il programma è troppo lungo.`, 1);
  const out = [];
  let line = 1;
  for (const piece of pieces(text)) {
    if (piece.kind === 'unknown')
      throw new ProgramError(it`Il carattere «${piece.text}» non fa parte del linguaggio.`, line);
    if (piece.kind !== 'space' && piece.kind !== 'comment') out.push({ ...piece, line });
    line += piece.text.split('\n').length - 1;
  }
  out.push({ kind: 'end', text: '', line });
  return out;
}
