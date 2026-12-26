// How the values that a program shows change with one of its parameters. The program is repeated with some seeds for
// each value of the parameter, a little at a time, so that the page never stops.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { WORK } from '../system/budget.mjs';
import { samples, summary } from '../system/run.mjs';
import { axes, key, room } from './axes.mjs';
import { legend } from './time.mjs';

const POINTS = 24;
const TIMES = 8;

/** The values that a parameter takes: all of them when they are few and whole. */
function values({ value, least, most }) {
  const few = [value, least, most].every(Number.isInteger) && most - least <= POINTS;
  const n = few ? most - least : POINTS;
  const whole = [value, least, most].every(Number.isInteger) && most - least > 1;
  return Array.from({ length: n + 1 }, (_, i) => {
    const at = least + ((most - least) * i) / n;
    return whole ? Math.round(at) : at;
  });
}
/** Draws the curve of a parameter; the function that is returned stops the work. */
export function curve(host, { program, params, name, seed }) {
  const item = program.items.find(one => one.kind === 'param' && one.name === name);
  const list = values(item);
  const found = [];
  let timer = 0;
  const here = params.get(name) ?? item.value;
  /** One drawing for the values that have the same scale: the shares together, every other value by itself. */
  const plot = places => {
    const pick = ({ at, rows }) => ({ at, list: places.map(k => rows[k].mean) });
    const points = found.map(pick);
    const labels = places.map(k => found[0].rows[k].label);
    const plane = axes([list[0], list.at(-1)], room(points.flatMap(point => point.list)), {
      across: item.meaning ?? name,
      height: 250,
    });
    return el(
      'figure',
      { class: 'chart' },
      svg(
        'svg',
        {
          class: 'plot',
          viewBox: `0 0 ${plane.width} ${plane.height}`,
          role: 'img',
          'aria-label': it`${labels.join(', ')} al variare di ${name}`,
        },
        plane.node,
        svg('path', { class: 'cursor', d: `M${plane.x(here)} ${plane.top}V${plane.bottom}` }),
        key(labels).map(({ hue }, k) => [
          svg('path', {
            class: `curve ${hue}`,
            d: 'M' + points.map(point => `${plane.x(point.at)} ${plane.y(point.list[k])}`).join('L'),
          }),
          points.map(point =>
            svg('circle', { class: `head ${hue}`, cx: plane.x(point.at), cy: plane.y(point.list[k]), r: 3 }),
          ),
        ]),
      ),
      legend(labels),
    );
  };
  const draw = () => {
    const shares = found[0].rows.flatMap(({ share }, k) => (share ? [k] : []));
    const others = found[0].rows.flatMap(({ share }, k) => (share ? [] : [[k]]));
    host.replaceChildren(
      ...[...(shares.length ? [shares] : []), ...others].map(plot),
      el(
        'p',
        { class: 'aside' },
        program.chance
          ? it`Ogni punto è la media di ${TIMES} campioni. La linea verticale indica il valore scelto con il cursore.`
          : it`La linea verticale indica il valore scelto con il cursore.`,
      ),
    );
  };
  const next = () => {
    const at = list[found.length];
    const times = program.chance ? TIMES : 1;
    try {
      const all = samples(program, { params: new Map(params).set(name, at), seed, times, work: WORK });
      found.push({ at, rows: summary(all) });
      draw();
    } catch (error) {
      if (error.name !== 'ProgramError') throw error;
      list.splice(found.length, 1); // with this value the program gives no result: the curve passes over it
    }
    if (found.length < list.length) timer = setTimeout(next, 0);
    else if (!found.length)
      host.replaceChildren(
        el('p', { class: 'empty' }, it`Il programma non dà alcun risultato in questo intervallo.`),
      );
  };
  host.replaceChildren(el('p', { class: 'empty' }, it`Calcolo in corso.`));
  timer = setTimeout(next, 0);
  return () => clearTimeout(timer);
}
