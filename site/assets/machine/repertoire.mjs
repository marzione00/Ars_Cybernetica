// The sets of strings, one row for each string. After a comparison the strings that are recognised are marked, with the
// bits by which the first detector recognises them.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { percent, whole } from '../common/numbers.mjs';
import { Strings } from '../system/values.mjs';
import { equal, full, runs, written } from '../system/strings.mjs';
import { nothing } from './time.mjs';

const ROWS = 24;
const [SIDE, STEP] = [9, 11];

/** The places, from the left, of the bits by which a detector recognises a string. */
export function reasons({ rule, threshold }, detector, string, length) {
  const same = ~(detector ^ string) & full(length);
  if (rule === 'alike') return equal(detector, string, length) >= threshold ? places(same, length) : [];
  let marks = runs(detector, string, length, threshold);
  let all = 0;
  for (let k = 0; k < threshold; k++) all |= marks << k;
  marks = all & full(length);
  return places(marks >>> 0, length);
}
const places = (value, length) => [...written(value, length)].flatMap((bit, i) => (bit === '1' ? [i] : []));

/** The first strings of a set. «about» gives, for each, the detector that recognises it and why. */
export function grid({ items, length }, { about = null, most = ROWS } = {}) {
  const rows = items.slice(0, most);
  return svg(
    'svg',
    {
      class: 'bits',
      viewBox: `0 0 ${length * STEP + 2} ${rows.length * STEP + 2}`,
      width: length * STEP + 2,
      height: rows.length * STEP + 2,
      'aria-hidden': 'true',
    },
    rows.map((item, y) => {
      const why = about?.(y);
      const hot = new Set(why?.places);
      return svg(
        'g',
        { class: why ? (why.places.length ? 'known' : 'unknown') : '' },
        [...written(item, length)].map((bit, x) =>
          svg('rect', {
            class: (bit === '1' ? 'one' : 'zero') + (hot.has(x) ? ' hot' : ''),
            x: x * STEP + 1,
            y: y * STEP + 1,
            width: SIDE,
            height: SIDE,
          }),
        ),
      );
    }),
  );
}
function card(name, set, test) {
  const { items, length } = set;
  const about =
    test &&
    (y => {
      const { first } = test.found[y];
      return { places: first < 0 ? [] : reasons(test, test.detectors.items[first], items[y], length) };
    });
  const known = test?.found.filter(({ hits }) => hits).length;
  const count =
    items.length === 1
      ? it`una stringa di ${length} bit`
      : it`${whole(items.length)} stringhe di ${length} bit`;
  const told = test
    ? it`Riconosciute ${whole(known)} su ${whole(items.length)}, cioè ${percent(known / items.length)}`
    : count;
  return el(
    'li',
    { class: test ? 'tested' : '' },
    el('h3', {}, name),
    el('p', {}, told),
    items.length ? grid(set, { about }) : null,
    items.length > ROWS ? el('p', { class: 'aside' }, it`Sono mostrate le prime ${ROWS}.`) : null,
  );
}
export function repertoire(step, { program, result }) {
  const made = program.items.filter(
    item => item.kind === 'let' && result.values.get(item.name) instanceof Strings,
  );
  const now = program.items.indexOf(step.item); // −1 before the first instruction
  const sets = made
    .filter(item => program.items.indexOf(item) <= now)
    .map(item => [item.name, result.values.get(item.name)]);
  if (!made.length) return nothing(it`Il programma non contiene insiemi di stringhe.`);
  if (!sets.length) return nothing(it`Nessun insieme è ancora stato definito.`);
  const test = result.tests.findLast(one => one.item === step.item);
  const cards = sets.map(([name, set]) => card(name, set, test?.strings === set ? test : null));
  // The strings of a comparison may have been made on the spot, without a name of their own.
  if (test && !sets.some(([, set]) => set === test.strings))
    cards.push(card(it`stringhe confrontate`, test.strings, test));
  const long = sets.some(([, { length }]) => length > 20);
  return { node: el('ul', { class: long ? 'repertoire long' : 'repertoire' }, cards), update: () => {} };
}
