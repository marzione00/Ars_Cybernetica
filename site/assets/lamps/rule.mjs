// The rule of the lamp that the reader has chosen: an answer for every state of those that it watches, to be turned over
// with a touch.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { character } from './net.mjs';

const CHARACTERS = {
  constant: it`Risponde sempre nello stesso modo, e la lampada è ferma.`,
  settled: it`Una delle lampade osservate può decidere da sola la risposta.`,
  open: it`Per rispondere occorre guardarle tutte.`,
};
const name = lamp => whole(lamp + 1);

/** turn(state): the reader turns over the answer to a state. now: the present state of all the lamps. */
export function ruleOf({ watched, rules }, lamp, now, turn) {
  const [list, rule] = [watched[lamp], rules[lamp]];
  const K = list.length;
  const present = list.reduce((sum, i) => 2 * sum + now[i], 0);
  const answers = [...rule].map((answer, state) => {
    const seen = list.map((one, i) => [one, (state >> (K - 1 - i)) & 1]);
    const told = seen
      .map(([one, lit]) => (lit ? it`${name(one)} accesa` : it`${name(one)} spenta`))
      .join(', ');
    const response = answer ? it`accesa` : it`spenta`;
    return button(
      [
        el(
          'span',
          { class: 'seen', 'aria-hidden': 'true' },
          seen.map(([, lit]) => el('i', { class: lit ? 'bulb lighted' : 'bulb' })),
        ),
        el('i', { class: answer ? 'bulb answer lighted' : 'bulb answer', 'aria-hidden': 'true' }),
      ],
      () => turn(state),
      {
        class: state === present ? 'case present' : 'case',
        'aria-label': told ? `${told}: ${response}` : response,
      },
    );
  });
  return [
    el(
      'p',
      {},
      K
        ? it`La lampada ${name(lamp)} osserva: ${list.map(name).join(', ')}.`
        : it`La lampada ${name(lamp)} non osserva nessuno.`,
    ),
    el('div', { class: 'cases', role: 'group', 'aria-label': it`Le risposte della regola` }, answers),
    el('p', { class: 'character' }, CHARACTERS[character(rule)]),
  ];
}
