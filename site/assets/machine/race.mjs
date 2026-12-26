// The race of some species that adapt to one another: every species as a column that rises and falls with its fitness,
// and below the fitness of each one, generation after generation.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { Race } from '../system/values.mjs';
import { columns, courses } from './columns.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const RESTS = 40; // generations for which a species that has changed stays marked

function parts(course) {
  const { fitness, moves, first, stopped, generations } = course;
  const group = a => (a < first ? 'one' : 'two');
  const lately = (a, now) => moves.some(({ t, species }) => species === a && t <= now && t > now - RESTS);
  return {
    drawing: columns({
      rows: fitness,
      low: 0.3,
      high: 0.9,
      marks: [0.5],
      classOf: (a, now) => group(a) + (lately(a, now) ? ' moved' : ''),
    }),
    legend: el(
      'ul',
      { class: 'legend' },
      el('li', { class: 'one' }, it`primo gruppo`),
      el('li', { class: 'two' }, it`secondo gruppo`),
      stopped !== null && el('li', { class: 'event' }, it`la corsa si ferma`),
    ),
    curve: courses({
      rows: fitness,
      lasts: generations,
      across: it`generazioni`,
      about: it`Adattamento di ciascuna specie, generazione per generazione`,
      hue: group,
      events: stopped === null ? [] : [stopped],
    }),
  };
}
/** A race that has ended, for a page that does not move. */
export function atEnd(course) {
  const { drawing, legend, curve } = parts(course);
  for (const { at } of [drawing, curve]) at(course.generations);
  return el('figure', { class: 'chart' }, drawing.node, legend, curve.node);
}
export const isRace = value => value instanceof Race;

export function race(step, work) {
  const last = lastOf(work, step.item, isRace);
  if (!last) return nothing(it`Nessuna corsa è ancora cominciata.`);
  return film(
    {
      ...parts(last.value),
      end: last.value.generations,
      whole: true,
      unit: it`generazione`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
