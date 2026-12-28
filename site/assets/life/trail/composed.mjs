// A challenge that a reader has composed, written in the address of the page. What comes from an address comes from anyone:
// it is read only if it has exactly this form and could be a challenge, and it carries no words.
import { read, steps, written } from '../../system/forms.mjs';

const LETTERS = { hexagon: 'e', square: 'q' };
/** The goals that can be asked, with their letter; most: the greatest number, for those that have one. */
export const ASKED = {
  reach: { letter: 'r', lit: true },
  drawn: { letter: 'd', lit: true },
  empty: { letter: 'v' },
  cycle: { letter: 'c', most: 60 },
  lasts: { letter: 'l', most: 500 },
};
export const ROOM = 12;
export const MOST = 12; // stones that may be laid
const LONGEST = 3000; // characters
const PLACES = String.raw`(?:(\d{1,2})-(\d{1,2})-([\dbo$]+))?`;
const FORM = new RegExp(
  String.raw`^#gara\.([eq])\.(\d{1,2})\.([rdvcl])(\d{0,3})\.${PLACES}\.${PLACES}\.(\d{1,5})-(\d{1,5})-(\d{1,5})$`,
);

/** Some places, from the corner of the clearing. */
function packed(points) {
  if (!points.length) return '';
  const [a, b] = [0, 1].map(k => Math.min(...points.map(point => point[k])) + ROOM);
  return [a, b, written(points)].join('-');
}
function unpacked(lattice, [a, b, code]) {
  if (code === undefined) return [];
  const points = read(code).map(([x, y]) => [x + Number(a) - ROOM, y + Number(b) - ROOM]);
  return points.length && points.every(point => steps(lattice, point) <= ROOM) ? points : null;
}
/** The address of a challenge; marks: those of the answer of whoever has composed it. */
export function addressOf({ lattice, stones, given, lit, goal }, marks) {
  const [[name, wanted]] = Object.entries(goal);
  const asked = ASKED[name].letter + (ASKED[name].most ? wanted : '');
  const places = [given.flatMap(one => one.points), lit.flat()].map(packed);
  return '#gara.' + [LETTERS[lattice], stones, asked, ...places, marks.join('-')].join('.');
}
/** What an address asks, { task, marks }; null if it is not the address of a challenge. */
export function fromAddress(hash) {
  const text = hash.replaceAll('%24', '$');
  const found = text.length <= LONGEST ? FORM.exec(text) : null;
  if (!found) return null;
  const [, letter, many, asked, number, ...rest] = found;
  const lattice = letter === 'e' ? 'hexagon' : 'square';
  const [given, lit] = [rest.slice(0, 3), rest.slice(3, 6)].map(part => unpacked(lattice, part));
  const [name, { most = 0, lit: needed }] = Object.entries(ASKED).find(([, one]) => one.letter === asked);
  const [stones, wanted] = [many, number].map(Number);
  const marks = rest.slice(6).map(Number);
  const sound =
    given && lit && stones >= 1 && stones <= MOST && (most ? wanted >= 1 && wanted <= most : !number);
  if (!sound || (needed && !lit.length) || marks.includes(0)) return null;
  return { task: taskOf({ lattice, stones, given, lit, name, wanted }), marks };
}
/** A challenge from its parts. */
export const taskOf = ({ lattice, stones, given, lit, name, wanted }) => ({
  ...{ id: 'gara', lattice, room: ROOM, stones },
  given: given.length ? [{ points: given }] : [],
  lit: ASKED[name].lit ? [lit] : [],
  goal: { [name]: ASKED[name].most ? wanted : true },
});
