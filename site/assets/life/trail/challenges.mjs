// The four kinds of challenge, in the form that trail.mjs follows: those of the regions, that of the day, one that has come
// with an address, one that is being composed.
import { LOCALE, it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { CHARGES, PLACES } from './charges.mjs';
import { addressOf } from './composed.mjs';
import { chargeOf } from './composer.mjs';
import { dayOf, keepDay, streak, surpasses, taskOf } from './daily.mjs';
import { achieve } from './progress.mjs';
import { RECORDS } from './records.mjs';
import { REGIONS, TASKS } from './regions.mjs';

/** A day in words. */
export const dayName = day =>
  new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(day + 'T00:00:00Z'),
  );
const measures = ([stones, time, space]) =>
  it`sassi ${whole(stones)}, tempo ${whole(time)}, spazio ${whole(space)}`;

/** A challenge of the regions; its address tells the region and its number, as in #sfida.3.7. */
export function campaign(task) {
  const names = Object.keys(REGIONS);
  const region = names.find(name => REGIONS[name].includes(task));
  const number = REGIONS[region].indexOf(task) + 1;
  const following = TASKS[TASKS.indexOf(task) + 1];
  return {
    ...{ task, kerb: region, charge: CHARGES[task.id], where: `${PLACES[region].name} · ${number}` },
    ...{ best: RECORDS[task.id], rival: it`la migliore nota` },
    address: `#sfida.${names.indexOf(region) + 1}.${number}`,
    keep: marks => achieve(task, marks),
    next: following && (() => campaign(following)),
  };
}
/** The challenge at an address of that kind, or null. */
export function campaignAt(hash) {
  const [, region, number] = /^#sfida\.([1-6])\.(\d{1,2})$/.exec(hash) ?? [];
  const task = Object.values(REGIONS)[region - 1]?.[number - 1];
  return task ? campaign(task) : null;
}
/** The challenge of the day. tell(text): the page offers a text to be sent to others. */
export function today(tell) {
  const day = dayOf(new Date());
  const { task, marks: drawn } = taskOf(day);
  const told = marks =>
    [
      it`Ludus Vitae, ${dayName(day)}`,
      measures(marks) + (surpasses(task, marks, drawn) ? it`, meglio di chi l’ha disegnata` : ''),
      new URL('#oggi', location.href).href,
    ].join('\n');
  return {
    ...{
      task,
      kerb: 'pools',
      address: '#oggi',
      where: dayName(day),
      best: drawn,
      rival: it`chi l’ha disegnata`,
    },
    charge: {
      title: it`La sfida del giorno`,
      text: it`Con non più di ${task.stones} sassi, ottenere esattamente la figura accesa in una delle generazioni che seguono.`,
      hint: it`La figura è nata da un inizio con ${drawn[0]} sassi, dopo ${drawn[1]} generazioni.`,
      get done() {
        return it`Giorni di seguito: ${streak(day)}. La prossima arriva domani, ed è la stessa per tutti.`;
      },
    },
    keep: marks => keepDay(task, marks),
    more: marks => [[it`Racconta`, () => tell(told(marks))]],
  };
}
/** A challenge that somebody has sent. */
export const received = ({ task, marks }) => ({
  ...{ task, kerb: 'duel', charge: chargeOf(task), where: it`Mandata da un altro lettore` },
  ...{ best: marks, rival: it`chi l’ha composta`, keep: own => own },
});
/** A challenge that the reader is trying before sending it. send(address); back(): goes back to composing it. */
export const tried = (task, send, back) => ({
  ...{
    task,
    kerb: 'duel',
    charge: chargeOf(task),
    where: it`Da risolvere prima di mandarla`,
    keep: own => own,
  },
  more: marks => [
    [it`Manda la sfida`, () => send(addressOf(task, marks))],
    [it`Modifica`, back],
  ],
});
