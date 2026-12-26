// The race of some species that adapt to one another: every species as a column that rises and falls with its fitness,
// and below the fitness of each one, generation after generation.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { Race } from '../system/values.mjs';
import { axes, room } from './axes.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const [WIDTH, HEIGHT, MARGIN] = [640, 150, 34];
const [LOW, HIGH] = [0.3, 0.9]; // the fitness at the foot and at the top of the columns
const RESTS = 40; // generations for which a species that has changed stays marked
const ALONE = 400; // points of a curve

const groupOf = ({ first }, a) => (a < first ? 'one' : 'two');

/** The columns of the species: { node, at(generation) }. */
function columns(course) {
  const { fitness, moves, amount } = course;
  const step = (WIDTH - 2 * MARGIN) / amount;
  const wide = Math.min(46, step * 0.6);
  const foot = HEIGHT - 24;
  const y = value => foot - ((Math.max(LOW, value) - LOW) / (HIGH - LOW)) * (foot - 8);
  const half = y(0.5);
  const x = a => MARGIN + (a + 0.5) * step - wide / 2;
  const bars = fitness[0].map((_, a) => svg('rect', { x: x(a).toFixed(1), width: wide.toFixed(1) }));
  const node = svg(
    'svg',
    { class: 'race', viewBox: `0 0 ${WIDTH} ${HEIGHT}`, 'aria-hidden': 'true' },
    bars,
    svg('path', { class: 'half', d: `M${MARGIN / 2} ${half}H${WIDTH - MARGIN / 2}` }),
    bars.map((_, a) =>
      svg(
        'text',
        { class: 'note', x: MARGIN + (a + 0.5) * step, y: HEIGHT - 6, 'text-anchor': 'middle' },
        whole(a + 1),
      ),
    ),
  );
  const at = generation => {
    const now = Math.min(generation, fitness.length - 1);
    const lately = new Set(
      moves.filter(({ t }) => t <= now && t > now - RESTS).map(({ species }) => species),
    );
    bars.forEach((bar, a) => {
      const top = y(fitness[now][a]);
      bar.setAttribute('y', top.toFixed(1));
      bar.setAttribute('height', (foot - top).toFixed(1));
      bar.setAttribute('class', groupOf(course, a) + (lately.has(a) ? ' moved' : ''));
    });
  };
  return { node, at };
}
/** The fitness of every species, with a cursor on the generation: { node, at(generation) }. */
function curves(course) {
  const { fitness, generations, stopped } = course;
  const plane = axes([0, generations], room(fitness.flat()), { across: it`generazioni`, height: 250 });
  const every = Math.max(1, Math.ceil(generations / ALONE));
  const moments = fitness.map((_, t) => t).filter(t => t % every === 0 || t === generations);
  const line = a => moments.map((t, i) => `${i ? 'L' : 'M'}${plane.x(t)} ${plane.y(fitness[t][a])}`).join('');
  const cursor = svg('path', { class: 'cursor' });
  const node = svg(
    'svg',
    {
      class: 'plot racing',
      viewBox: `0 0 ${plane.width} ${plane.height}`,
      role: 'img',
      'aria-label': it`Adattamento di ciascuna specie, generazione per generazione`,
    },
    plane.node,
    stopped !== null &&
      svg('path', { class: 'halt', d: `M${plane.x(stopped)} ${plane.top}V${plane.bottom}` }),
    fitness[0].map((_, a) => svg('path', { class: 'curve ' + groupOf(course, a), d: line(a) })),
    cursor,
  );
  const at = generation => cursor.setAttribute('d', `M${plane.x(generation)} ${plane.top}V${plane.bottom}`);
  return { node, at };
}
const legend = ({ stopped }) =>
  el(
    'ul',
    { class: 'legend' },
    el('li', { class: 'one' }, it`primo gruppo`),
    el('li', { class: 'two' }, it`secondo gruppo`),
    stopped !== null && el('li', { class: 'halt' }, it`la corsa si ferma`),
  );
/** A race that has ended, for a page that does not move. */
export function atEnd(course) {
  const [bars, lines] = [columns(course), curves(course)];
  for (const { at } of [bars, lines]) at(course.generations);
  return el('figure', { class: 'chart' }, bars.node, legend(course), lines.node);
}
export const isRace = value => value instanceof Race;

export function race(step, work) {
  const last = lastOf(work, step.item, isRace);
  if (!last) return nothing(it`Nessuna corsa è ancora cominciata.`);
  const { value } = last;
  return film(
    {
      drawing: columns(value),
      legend: legend(value),
      curve: curves(value),
      end: value.generations,
      whole: true,
      unit: it`generazione`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
