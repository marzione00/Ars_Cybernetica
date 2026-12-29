// Which species there are. An island that is peopled has a line for each species of the mainland, drawn in the years in
// which it is there; equal islands that receive the same species in different orders have a line each, and a place for
// every species.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { ISLANDS, counts, kinds } from '../system/assembly.mjs';
import { Orders, Settling } from '../system/values.mjs';
import { course } from './course.mjs';
import { film, lastOf } from './film.mjs';
import { nothing } from './time.mjs';

const WIDTH = 640;
const [LEFT, RIGHT] = [58, WIDTH - 24]; // the same margins as the axes below
const frame = (height, label, ...parts) =>
  svg(
    'svg',
    { class: 'plot roll', viewBox: `0 0 ${WIDTH} ${height}`, role: 'img', 'aria-label': label },
    parts,
  );

/** The years in which a species is there, as pairs [first, last]. */
function stays(years, one) {
  const found = [];
  years.forEach((here, year) => {
    if (!here[one]) return;
    if (found.at(-1)?.[1] === year - 1) found.at(-1)[1] = year;
    else found.push([year, year]);
  });
  return found;
}
function settlingOf({ years, rest, amount }) {
  const end = years.length - 1;
  const present = counts({ years });
  const pace = (RIGHT - LEFT) / end;
  const tall = Math.min(14, 300 / amount);
  const height = Math.round(amount * tall) + 30;
  const lines = Array.from({ length: amount }, (_, one) => stays(years, one));
  const marks = lines.map((_, one) =>
    svg('path', { class: `stay ${one % 2 ? 'odd' : 'even'}`, 'stroke-width': (0.62 * tall).toFixed(1) }),
  );
  const told = svg('text', { class: 'note name', x: RIGHT, y: height - 6, 'text-anchor': 'end' });
  const x = year => (LEFT + pace * year).toFixed(1);
  const at = year => {
    marks.forEach((mark, one) => {
      const seen = lines[one].filter(([first]) => first <= year);
      const y = ((one + 0.5) * tall + 6).toFixed(1);
      mark.setAttribute(
        'd',
        seen
          .map(([first, last]) => `M${x(first - 0.4)} ${y}H${x(Math.min(end, Math.min(last, year) + 0.4))}`)
          .join(''),
      );
    });
    told.textContent = it`specie presenti: ${whole(present[year])} su ${whole(amount)}`;
  };
  const most = Math.max(...present, rest, 1) * 1.15;
  return {
    drawing: { node: frame(height, it`Le specie presenti sull’isola, anno per anno`, marks, told), at },
    curve: course({
      end,
      across: it`anni`,
      most,
      level: rest,
      curves: [{ up: it`numero di specie`, hue: 'one', shares: present }],
    }),
    legend: el('ul', { class: 'legend roll' }, el('li', { class: 'level' }, it`equilibrio previsto`)),
    end,
    unit: it`anno`,
  };
}

const ROW = 13;
/** A hexagon for a species, as wide as the room that it fills. */
function place([x, y], room) {
  const r = 5.6 * (0.45 + 0.55 * Math.sqrt(Math.min(1, room)));
  const corner = i => {
    const angle = (Math.PI / 3) * i;
    return `${(x + r * Math.cos(angle)).toFixed(1)} ${(y + r * Math.sin(angle)).toFixed(1)}`;
  };
  return `M${[0, 1, 2, 3, 4, 5].map(corner).join('L')}Z`;
}
/** After how many islands each final community begins. */
const starts = ends => ends.map((_, i) => ends.slice(0, i).reduce((sum, many) => sum + many, 0));
function ordersOf({ size, islands, ends }) {
  const end = islands[0].stages.length - 1;
  const wide = Math.min(34, (RIGHT - LEFT - 150) / size);
  const height = ROW * ISLANDS + 34;
  const x = one => LEFT + (one + 0.5) * wide;
  const y = row => 8 + (row + 0.5) * ROW;
  const first = starts(ends);
  const group = row => first.findLastIndex(start => start <= row);
  const ground = svg('path', {
    class: 'ground',
    d: islands
      .map((_, row) => Array.from({ length: size }, (_, one) => `M${x(one)} ${y(row)}h0`).join(''))
      .join(''),
  });
  const marks = islands.map((_, row) => svg('path', { class: `stay ${group(row) % 2 ? 'odd' : 'even'}` }));
  const side = LEFT + size * wide + 14;
  const names = svg(
    'g',
    { class: 'ends' },
    ends.map((many, i) => {
      const [top, bottom] = [8 + first[i] * ROW + 2, 8 + (first[i] + many) * ROW - 2];
      const text = many === 1 ? it`comunità ${i + 1}: un’isola` : it`comunità ${i + 1}: ${many} isole`;
      return [
        svg('path', { class: 'brace', d: `M${side} ${top}h5V${bottom}h-5` }),
        svg('text', { class: 'note', x: side + 12, y: (top + bottom) / 2 + 4 }, text),
      ];
    }),
  );
  const told = svg('text', { class: 'note name', x: RIGHT, y: height - 6, 'text-anchor': 'end' });
  const different = Array.from({ length: end + 1 }, (_, stage) => kinds(islands, stage).size);
  const at = stage => {
    marks.forEach((mark, row) => {
      const room = islands[row].stages[stage];
      mark.setAttribute('d', room.map((own, one) => (own ? place([x(one), y(row)], own) : '')).join(''));
    });
    names.setAttribute('class', stage < end ? 'ends gone' : 'ends');
    told.textContent = it`comunità diverse: ${whole(different[stage])}`;
  };
  return {
    drawing: {
      node: frame(height, it`Le specie presenti su ciascuna isola`, ground, marks, names, told),
      at,
    },
    curve: course({
      end,
      across: it`arrivi`,
      most: ISLANDS,
      curves: [{ up: it`comunità diverse`, hue: 'one', shares: different }],
    }),
    end,
    unit: it`arrivo`,
  };
}
const shownOf = value => (value instanceof Orders ? ordersOf(value) : settlingOf(value));

/** The whole course, for a page that does not move. */
export function atEnd(value) {
  const { drawing, curve, legend, end } = shownOf(value);
  for (const one of [drawing, curve]) one.at(end);
  return el('figure', { class: 'chart' }, drawing.node, legend, curve.node);
}
export const isRoll = value => value instanceof Orders || value instanceof Settling;

export function roll(step, work) {
  const last = lastOf(work, step.item, isRoll);
  if (!last) return nothing(it`Nessuna isola è ancora stata popolata.`);
  const made = last.item === step.item && step.item.kind === 'let';
  return film({ ...shownOf(last.value), whole: true, made }, work);
}
