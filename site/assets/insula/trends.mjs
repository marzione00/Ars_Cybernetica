// The history of the island as rows of small charts, one for each species: the line of the island, the dashed one of the
// island that serves as a control, a tick for each deed of the reader.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { SPECIES } from './species.mjs';
import { COUNTS, PEOPLE, amount } from './words.mjs';

const [WIDE, HIGH, FOOT] = [200, 36, 33];
const POINTS = 200; // of a line, at most
const LEAST = { onRock: 4, insects: 10, goat: 20, dog: 5, gull: 20, star: 5 }; // the scale of a chart, where there is little
const valueOf = name => year => (name in COUNTS ? year[name] : year.counts[name]);
/** How much there is of it at this moment. */
const present = (name, world) => (name in COUNTS ? world.now[name] : world.count(name));
const nameOf = name => COUNTS[name] ?? PEOPLE[name].name;

/** A line through the years; most: the value at the top. */
function line(years, value, most, last) {
  const every = Math.max(1, Math.ceil(years.length / POINTS));
  const list = years.filter((_, i) => i % every === 0 || i === years.length - 1);
  const x = year => (last ? (year.year / last) * WIDE : 0);
  const y = year => FOOT - (value(year) / most) * (FOOT - 3);
  return `M${list.map(year => `${x(year).toFixed(1)} ${y(year).toFixed(1)}`).join('L')}`;
}
function row(name, world, control) {
  const value = valueOf(name);
  const all = [world, control].filter(Boolean);
  const last = Math.max(...all.map(one => one.year), 1);
  const most = Math.max(LEAST[name] ?? 0.1, ...all.flatMap(one => one.years.map(value)));
  const [now, other] = [present(name, world), control && present(name, control)];
  const told = control
    ? it`${nameOf(name)}: ${amount(name, now)}, sull’isola di controllo ${amount(name, other)}`
    : `${nameOf(name)}: ${amount(name, now)}`;
  const chart = svg(
    'svg',
    { viewBox: `0 0 ${WIDE} ${HIGH}`, preserveAspectRatio: 'none', role: 'img', 'aria-label': told },
    svg('path', { class: 'axis', d: `M0 ${FOOT}H${WIDE}` }),
    world.deeds.map(({ year }) => svg('path', { class: 'deed', d: `M${(year / last) * WIDE} 2V${FOOT}` })),
    control && svg('path', { class: 'other', d: line(control.years, value, most, last) }),
    svg('path', { class: 'own', d: line(world.years, value, most, last) }),
  );
  return el(
    'li',
    { class: `is-${name}` },
    el('b', {}, nameOf(name)),
    el('span', {}, amount(name, now), control && el('small', {}, amount(name, other))),
    chart,
  );
}
/** The rows that are worth showing: those of the experiment, or whoever has been on the island at least once. */
const followed = ({ trial, world }) =>
  trial
    ? [...trial.experiment.shown, ...(trial.experiment.also ?? [])]
    : [...SPECIES.filter(name => name in world.first), ...Object.keys(COUNTS)];

export class Trends {
  constructor() {
    this.list = el('ul', { class: 'trends' });
    this.span = el('p', { class: 'about' });
    this.node = el('div', {}, this.span, this.list);
  }
  show(course) {
    const { world, control } = course;
    const years = whole(world.year);
    this.span.textContent = control
      ? it`Dall’inizio all’anno ${years}. La linea tratteggiata e il secondo numero appartengono all’isola di controllo.`
      : it`Dall’inizio all’anno ${years}. I segni verticali indicano gli interventi.`;
    this.list.replaceChildren(...followed(course).map(name => row(name, world, control)));
  }
}
