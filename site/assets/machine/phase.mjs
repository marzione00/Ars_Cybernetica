// The space of the states. With one state it shows its rate against its value, and the equilibria where the rate is
// zero; with two or more, the course of the first two among the arrows of the rates. When they are two, the lines along
// which one of the rates is zero cross where the system can rest.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { mix } from '../figures/engine/space.mjs';
import { equilibria } from '../system/loop.mjs';
import { ASIDE, rates } from '../system/run.mjs';
import { axes, room } from './axes.mjs';
import { nothing } from './time.mjs';
import { zeros } from './zeros.mjs';

/** The place reached at a frame that may lie between two of those that are kept. */
function pointAt(frames, names, at) {
  const [a, b] = [Math.floor(at), Math.min(frames.length - 1, Math.floor(at) + 1)];
  return names.map(name => mix(frames[a].values.get(name), frames[b].values.get(name), at - a));
}
function drawing(plane, label, inside, caption) {
  return el(
    'figure',
    { class: 'chart' },
    svg(
      'svg',
      { class: 'plot', viewBox: `0 0 ${plane.width} ${plane.height}`, role: 'img', 'aria-label': label },
      plane.node,
      inside,
    ),
    el('figcaption', {}, caption),
  );
}
function line(step, { program, result }) {
  const [name] = result.names;
  const { frames } = result;
  const reached = frames.map(({ values }) => values.get(name));
  const wide = room([...reached, 0], 0.35);
  const point = frames[0].values;
  const speed = value => rates(program, new Map(point).set(name, value), ASIDE)[0];
  const points = Array.from({ length: 161 }, (_, i) => {
    const value = mix(wide[0], wide[1], i / 160);
    return [value, speed(value)];
  }).filter(([, rate]) => Number.isFinite(rate));
  const plane = axes(wide, room([...points.map(([, rate]) => rate), 0], 0.1), {
    across: name,
    up: `${name}'`,
  });
  const found = equilibria(program, point, name, ...wide);
  const head = svg('circle', { class: 'head two', r: 5.5 });
  const node = drawing(
    plane,
    it`Velocità di ${name} in funzione del suo valore`,
    [
      svg('path', { class: 'zero', d: `M${plane.left} ${plane.y(0)}H${plane.right}` }),
      svg('path', {
        class: 'curve one',
        d: 'M' + points.map(([x, y]) => `${plane.x(x)} ${plane.y(y)}`).join('L'),
      }),
      found.map(({ x, stable }) =>
        svg('circle', { class: stable ? 'rest stable' : 'rest', cx: plane.x(x), cy: plane.y(0), r: 6 }),
      ),
      head,
    ],
    found.length
      ? it`Equilibri: ${found
          .map(({ x, stable }) => `${number(x, 3)} (${stable ? it`stabile` : it`instabile`})`)
          .join(', ')}. Il cerchio pieno è stabile, quello vuoto instabile.`
      : it`In questo intervallo la velocità non si annulla.`,
  );
  const update = share => {
    const [value] = pointAt(frames, [name], mix(step.before, step.frame, share));
    head.setAttribute('cx', plane.x(value));
    head.setAttribute('cy', plane.y(speed(value)));
  };
  return { node, update };
}
/** The direction in which the system moves from many points of a plane, as short lines. */
function arrows(speed, wide, plane) {
  const lines = [];
  const [across, up] = [14, 9];
  for (let i = 0; i < across; i++)
    for (let j = 0; j < up; j++) {
      const x = mix(...wide[0], (i + 0.5) / across);
      const y = mix(...wide[1], (j + 0.5) / up);
      const [u, v] = speed(x, y);
      const [du, dv] = [
        (u / (wide[0][1] - wide[0][0])) * (plane.right - plane.left),
        (-v / (wide[1][1] - wide[1][0])) * (plane.bottom - plane.top),
      ];
      const size = Math.hypot(du, dv);
      if (size > 1e-9 && size < Infinity)
        lines.push(
          `M${plane.x(x)} ${plane.y(y)}l${((du / size) * 13).toFixed(1)} ${((dv / size) * 13).toFixed(1)}`,
        );
    }
  return svg('path', { class: 'field', d: lines.join('') });
}
/** The two lines along which the first or the second of the rates is zero. */
const nullclines = (speed, wide, plane) =>
  ['one', 'two'].map((hue, k) =>
    svg('path', {
      class: `nullcline ${hue}`,
      d: zeros((x, y) => speed(x, y)[k], wide)
        .map(points => 'M' + points.map(([x, y]) => `${plane.x(x)} ${plane.y(y)}`).join('L'))
        .join(''),
    }),
  );
function plane2(step, { program, result }) {
  const { frames, names } = result;
  const pair = names.slice(0, 2);
  const at = frames.map(({ values }) => pair.map(name => values.get(name)));
  const wide = pair.map((_, k) =>
    room(
      at.map(point => point[k]),
      0.12,
    ),
  );
  const plane = axes(...wide, { across: pair[0], up: pair[1] });
  // Each rate depends on its own state in the first place: the pair may be written in any order.
  const order = pair.map(name =>
    program.items.filter(({ kind }) => kind === 'rate').findIndex(item => item.name === name),
  );
  const speed = (x, y) => {
    const all = rates(program, new Map(frames[0].values).set(pair[0], x).set(pair[1], y), ASIDE);
    return order.map(k => all[k]);
  };
  const alone = names.length === 2;
  const path = list => 'M' + list.map(([x, y]) => `${plane.x(x)} ${plane.y(y)}`).join('L');
  const done = svg('path', { class: 'curve one' });
  const head = svg('circle', { class: 'head two', r: 5.5 });
  const node = drawing(
    plane,
    it`Traiettoria nello spazio di ${pair[0]} e ${pair[1]}`,
    [
      arrows(speed, wide, plane),
      alone && nullclines(speed, wide, plane),
      svg('path', { class: 'curve faint one', d: path(at) }),
      done,
      head,
    ],
    it`I tratti indicano la direzione in cui il sistema si muove da ciascun punto.` +
      (alone
        ? ' ' +
          it`Lungo la linea a tratti lunghi non varia ${pair[0]}, lungo quella a tratti brevi non varia ${pair[1]}.`
        : ''),
  );
  const update = share => {
    const now = mix(step.before, step.frame, share);
    const last = pointAt(frames, pair, now);
    done.setAttribute('d', path([...at.slice(0, Math.floor(now) + 1), last]));
    head.setAttribute('cx', plane.x(last[0]));
    head.setAttribute('cy', plane.y(last[1]));
  };
  return { node, update };
}
export function phase(step, work) {
  const { names } = work.result;
  if (!names.length) return nothing(it`Il programma non contiene stati da rappresentare.`);
  return names.length === 1 ? line(step, work) : plane2(step, work);
}
