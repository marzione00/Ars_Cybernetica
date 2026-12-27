// A figure and its rule written in the address of the page, so that a reader can send them to another. What comes from an
// address comes from anyone: it is read only if it has exactly this form, and it can do nothing else than lay stones.
import { centred, read, straight, written } from '../system/forms.mjs';
import { LATTICES } from '../system/life.mjs';

const LETTERS = { hexagon: 'e', square: 'q' };
const LONGEST = 4000; // characters
const FORM = /^#([eq])\.([1-8]{0,8})-([0-8]{0,9})(?:\.([\dbo$]+))?$/;

const digits = text => [...new Set(text)].map(Number).sort();
/** What an address tells: { lattice, rule, points }, or null. Without a figure the points are none. */
export function fromAddress(hash) {
  const text = hash.replaceAll('%24', '$');
  const found = text.length <= LONGEST ? FORM.exec(text) : null;
  if (!found) return null;
  const [, letter, birth, stay, code] = found;
  const lattice = letter === 'e' ? 'hexagon' : 'square';
  const many = LATTICES[lattice].near(0).length;
  const rule = { birth: digits(birth), stay: digits(stay) };
  const points = read(code ?? '');
  if ((code && !points.length) || [...rule.birth, ...rule.stay].some(k => k > many)) return null;
  return { lattice, rule, points: points.length ? centred(points) : [] };
}
/** The address of what lives on a board, or null if there is nothing, or too much. */
export function toAddress({ lattice, rule, cells, wide }) {
  const places = [...cells.keys()].filter(i => cells[i]);
  if (!places.length) return null;
  const text = addressOf(
    lattice,
    rule,
    written(places.map(i => straight(lattice, [i % wide, Math.floor(i / wide)]))),
  );
  return text.length <= LONGEST ? text : null;
}
export const addressOf = (lattice, { birth, stay }, code) =>
  `#${LETTERS[lattice]}.${birth.join('')}-${stay.join('')}${code ? '.' + code : ''}`;
