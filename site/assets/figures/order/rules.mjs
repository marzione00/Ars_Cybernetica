// The sixteen rules that a lamp can follow when it watches two others, and those in which one answer is enough.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** A rule as its four answers, to «both out», «only the second lit», «only the first», «both lit». */
const RULES = Array.from({ length: 16 }, (_, i) => [8, 4, 2, 1].map(bit => (i & bit ? 1 : 0)));
const constant = ([a, b, c, d]) => a === b && b === c && c === d;
/** Whether a state of one of the two lamps settles the answer, whatever the other does. */
const settled = ([a, b, c, d]) => a === b || c === d || a === c || b === d;
export const KINDS = RULES.map(rule => (constant(rule) ? 'constant' : settled(rule) ? 'settled' : 'open'));
export const count = kind => KINDS.filter(one => one === kind).length;
const [STEP, CELL] = [70, 26];

export function figure() {
  const scene = new Sheet(
    it`Le sedici regole possibili con due lampade osservate, ciascuna con le sue quattro risposte: due sono costanti, dodici vengono decise dallo stato di una sola lampada, due richiedono sempre di guardarle entrambe`,
  );
  const cards = RULES.map((rule, i) => {
    const [x, y] = [(i % 8) * STEP, Math.floor(i / 8) * 98];
    return rule.map((answer, k) =>
      scene.cell(
        [x + (k % 2) * (CELL + 2), y + Math.floor(k / 2) * (CELL + 2)],
        [CELL, CELL],
        answer ? '●' : '○',
      ),
    );
  });
  scene.key(
    [0, 190],
    [
      ['teal', it`risposta sempre uguale`],
      ['blue', it`a volte basta una sola lampada`],
      ['red', it`occorrono sempre entrambe`],
    ],
  );
  const HUES = { constant: 'teal', settled: 'blue', open: 'red' };
  const steps = [
    it`Una lampada ne osserva due, che possono trovarsi in quattro stati. Una regola assegna a ciascuno stato una risposta, accesa o spenta. Le regole possibili sono sedici.`,
    it`In ${whole(count('constant'))} regole la risposta è sempre la stessa. La lampada non cambia mai, qualunque cosa osservi.`,
    it`In altre ${whole(count('settled'))} uno stato di una delle due lampade basta a decidere, e l’altra diventa ininfluente finché quello stato dura.`,
    it`Soltanto ${whole(count('open'))} regole richiedono sempre di guardarle entrambe. Chi sceglie a caso ne incontra una ogni otto lampade.`,
  ];
  const ORDER = ['constant', 'settled', 'open'];
  const show = k =>
    cards.forEach((cells, i) => {
      const seen = ORDER.indexOf(KINDS[i]) < k;
      for (const cell of cells) cell.colour(seen ? HUES[KINDS[i]] : '').fade(k === 0 || seen ? 1 : 0.4);
    });
  return { scene, steps, show };
}
