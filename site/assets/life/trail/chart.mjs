// The chart of the challenges: the regions of the island with their ten challenges, the seals won, the challenge of the day.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet, lights } from '../../play/sheet.mjs';
import { dayName } from './challenges.mjs';
import { CHARGES, PLACES } from './charges.mjs';
import { dayOf, days, streak } from './daily.mjs';
import { progress } from './progress.mjs';
import { RECORDS } from './records.mjs';
import { MEASURES, better, counts } from './referee.mjs';
import { REGIONS, TASKS } from './regions.mjs';

const indexes = MEASURES.map((_, i) => i);
/** The seals of a challenge: how many of its measures equal the best that is known, and how many there are. */
function sealsOf(task, marks) {
  const counted = indexes.filter(i => counts(task, i));
  const won = marks ? counted.filter(i => marks[i] && !better(task, i, RECORDS[task.id][i], marks[i])) : [];
  return [won.length, counted.length];
}
export class Chart extends Sheet {
  /** opens(task), today(), compose(), free(): what the reader chooses; returns(): nothing, and the sheet is closed. */
  constructor({ opens, today, compose, free, returns }) {
    super('chart', returns, 'chart');
    Object.assign(this, { opens, today, compose, free });
  }
  open(below) {
    const known = progress();
    const sums = TASKS.map(task => sealsOf(task, known.get(task.id)));
    const [won, all] = [0, 1].map(k => sums.reduce((sum, one) => sum + one[k], 0));
    this.node.replaceChildren(
      el(
        'p',
        { class: 'when' },
        it`Risolte ${whole(known.size)} su ${whole(TASKS.length)} · sigilli ${whole(won)} su ${whole(all)}`,
      ),
      el('h2', { id: 'chart' }, it`Le regioni dell’isola`),
      el(
        'p',
        { class: 'about' },
        it`Dieci sfide per regione. Ogni soluzione si misura in sassi posati, in generazioni e in posti toccati, e un sigillo premia chi eguaglia la migliore che si conosca.`,
      ),
      this.day(),
      ...Object.entries(REGIONS).map(([name, tasks]) => this.region(name, tasks, known)),
      el(
        'div',
        { class: 'keys' },
        button(it`Componi una sfida`, () => this.leave(this.compose)),
        button(it`Gioca liberamente`, () => this.leave(this.free)),
      ),
    );
    super.open(below);
  }
  day() {
    const day = dayOf(new Date());
    const row = streak(day);
    const done = days().has(day);
    const told = [
      done ? it`riuscita` : it`da disegnare`,
      row > 1 ? it`giorni di seguito: ${whole(row)}` : '',
    ];
    return el(
      'button',
      { type: 'button', class: 'day', onclick: () => this.leave(this.today) },
      el('b', {}, it`La sfida del giorno`),
      el('small', {}, `${dayName(day)}, ${told.filter(Boolean).join(', ')}`),
    );
  }
  region(name, tasks, known) {
    const steps = tasks.map((task, i) => {
      const marks = known.get(task.id);
      const [won, all] = sealsOf(task, marks);
      const told = marks ? it`risolta, sigilli ${won} su ${all}` : it`da risolvere`;
      return el(
        'li',
        {},
        el(
          'button',
          {
            type: 'button',
            class: marks ? 'solved' : null,
            onclick: () => this.leave(() => this.opens(task)),
            title: CHARGES[task.id].title,
          },
          el('span', { 'aria-hidden': 'true' }, String(i + 1)),
          el('span', { class: 'sr-only' }, `${CHARGES[task.id].title}, ${told}`),
          lights(won, all),
        ),
      );
    });
    return el(
      'section',
      { class: 'region', data: { region: name } },
      el('h3', {}, PLACES[name].name),
      el('p', {}, PLACES[name].about),
      el('ol', {}, steps),
    );
  }
}
