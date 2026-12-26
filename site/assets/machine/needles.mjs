// The units of an apparatus that looks for its stability: every deviation as a column above or below the middle, and
// below the course of all of them, with the moments when a unit has changed its connections.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { Search } from '../system/values.mjs';
import { key } from './axes.mjs';
import { columns, courses } from './columns.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const RESTS = 3; // hours for which a unit that has changed its connections stays marked

function parts({ levels, jumps, hours }) {
  const row = hours / (levels.length - 1); // hours between two rows
  const lately = (i, now) =>
    jumps.some(({ t, unit }) => unit === i && t <= now * row && t > now * row - RESTS);
  const hues = key(levels[0]);
  return {
    drawing: columns({
      rows: levels,
      low: -1.5,
      high: 1.5,
      base: 0,
      marks: [-1, 1],
      classOf: (i, now) => (lately(i, now) ? 'two moved' : 'one'),
    }),
    legend: el(
      'ul',
      { class: 'legend' },
      el('li', { class: 'one' }, it`scostamento di un’unità`),
      el('li', { class: 'two' }, it`ha appena cambiato i collegamenti`),
      jumps.length > 0 && el('li', { class: 'event' }, it`cambiamento`),
    ),
    curve: courses({
      rows: levels,
      lasts: hours,
      across: it`ore`,
      about: it`Scostamento di ciascuna unità nel tempo`,
      hue: i => hues[i].hue,
      events: jumps.map(({ t }) => t),
      limits: [-1, 1],
    }),
  };
}
/** The whole course, for a page that does not move. */
export function atEnd(search) {
  const { drawing, legend, curve } = parts(search);
  for (const { at } of [drawing, curve]) at(search.levels.length - 1);
  return el('figure', { class: 'chart' }, drawing.node, legend, curve.node);
}
export const isSearch = value => value instanceof Search;

export function needles(step, work) {
  const last = lastOf(work, step.item, isSearch);
  if (!last) return nothing(it`Nessun apparecchio è ancora in funzione.`);
  const { value } = last;
  return film(
    {
      ...parts(value),
      end: value.levels.length - 1,
      whole: true,
      unit: it`mezz’ore`,
      made: last.item === step.item && step.item.kind === 'let',
    },
    work,
  );
}
