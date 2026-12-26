// The lives of sixteen places in an office, day by day: the detectors follow one another, and one of them, which has
// discovered a stranger, stays where it is until the stranger comes back.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { DUTY, MEMORY, TRIAL } from '../../system/office.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { board } from './watch.mjs';

const [PLACES, DAYS, WIDTH, ROW] = [16, 80, 600, 15];
const HUES = { [TRIAL]: 'track', [DUTY]: 'curve blue', [MEMORY]: 'curve amber' };
const APART = 30; // days between the two arrivals, at least

/** A service in which a stranger is kept in memory at its first arrival and recognised by it at the second. */
export function story() {
  for (let seed = 1; ; seed++) {
    const watch = board({ places: PLACES, days: DAYS, seed, rate: 0.08, kept: 2 });
    for (const first of watch.visits) {
      const place = watch.states[first.day + 1]?.findIndex(
        (state, i) => state === MEMORY && watch.states[first.day][i] !== MEMORY,
      );
      const back = watch.visits.find(({ card, day }) => card === first.card && day > first.day);
      if (first.found && !first.remembered && place >= 0 && first.day < 25)
        if (back?.remembered && back.day >= first.day + APART) return { watch, place, first, back };
    }
  }
}
/** The stretches of one state in the row of a place. */
function stretches(states, place) {
  const list = [];
  states.forEach((day, i) => {
    const last = list.at(-1);
    if (last?.state === day[place]) last.to = i + 1;
    else list.push({ state: day[place], from: i, to: i + 1 });
  });
  return list;
}
/** Of the other detectors on duty at the first arrival, how many are no longer there at the return. */
export function othersReplaced({ watch: { states }, place, first, back }) {
  const serving = [...states[first.day].keys()].filter(i => i !== place && states[first.day][i] === DUTY);
  const left = i => stretches(states, i).some(({ from }) => from > first.day && from <= back.day);
  return { serving: serving.length, replaced: serving.filter(left).length };
}
export function figure() {
  const { watch, place, first, back } = story();
  const scene = new Sheet(
    it`Sedici posti di un ufficio per ottanta giorni: nella maggior parte i rilevatori si succedono, in uno il rilevatore che ha scoperto una scheda resta fino al ritorno di questa`,
  );
  const x = day => (day / DAYS) * WIDTH;
  const y = i => 24 + i * ROW;
  const bottom = y(PLACES - 1) + 14;
  const rows = Array.from({ length: PLACES }, (_, i) =>
    stretches(watch.states, i).map(({ state, from, to }) => ({
      from,
      to,
      i,
      wire: scene.wire(
        [
          [x(from) + 2, y(i)],
          [x(to) - 2, y(i)],
        ],
        HUES[state],
      ),
    })),
  ).flat();
  const marks = [first, back].map(({ day }, i) => ({
    day,
    line: scene.wire(
      [
        [x(day + 0.5), 6],
        [x(day + 0.5), bottom],
      ],
      'track dashed',
    ),
    name: scene.text([x(day + 0.5), -4], i ? it`ritorno` : it`primo arrivo`, 'red'),
  }));
  for (const day of [0, 20, 40, 60, 80]) scene.text([x(day), bottom + 20], String(day), 'quiet');
  scene.text([WIDTH, bottom + 42], it`giorni`, 'end');
  scene.key(
    [0, bottom + 34],
    [
      ['', it`in prova`],
      ['blue', it`in servizio`],
      ['amber', it`memoria`],
    ],
  );
  scene.room([-8, y(place) - 8], [WIDTH + 8, y(place) + 8]);
  const others = othersReplaced({ watch, place, first, back });
  const steps = [
    it`Ogni riga è un posto dell’ufficio. I tratti sottili sono rilevatori in prova, quelli spessi rilevatori in servizio, che a un certo momento vengono sostituiti.`,
    it`Il giorno ${whole(first.day)} arriva una scheda estranea. Uno dei rilevatori la riconosce, la verifica conferma, e il suo posto diventa memoria.`,
    it`Nelle settimane successive i rilevatori che erano in servizio quel giorno vengono sostituiti, ${whole(others.replaced)} su ${whole(others.serving)}. La memoria resta.`,
    it`Il giorno ${whole(back.day)} la stessa scheda ritorna, e la memoria la riconosce alla prima copia.`,
  ];
  const ENDS = [first.day, first.day + 6, back.day, DAYS];
  const show = (k, t) => {
    const now = mix(k ? ENDS[k - 1] : 0, ENDS[k], t);
    for (const { from, to, i, wire } of rows)
      wire
        .draw([
          [x(from) + 2, y(i)],
          [x(Math.max(from, Math.min(to, now))) - 2, y(i)],
        ])
        .fade(now > from + 0.4 ? 1 : 0);
    for (const { day, line, name } of marks)
      for (const part of [line, name]) part.fade(now >= day + 0.5 || (k === 1 && day === first.day) ? 1 : 0);
  };
  return { scene, steps, show };
}
