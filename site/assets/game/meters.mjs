// What a scenario asks the reader to keep an eye on, always in sight: some quantities with where the turn is taking them,
// what the volcano and the sky are about to do, and the seals held until now.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { awaited } from './breath.mjs';
import { held, measureOf } from './goals.mjs';
import { COLDEST, HOTTEST, warmth } from './rules.mjs';
import { GOAL_WORDS, SIGN_WORDS } from './tale.mjs';
import { GAS_NAMES } from './words.mjs';

const ROOM = 1.5; // how much longer than what matters a bar is
/** A gas: a full bar is a little more than there is at the beginning, or than a goal asks. A goal that is almost reached is
 *  not reached, and what has to grow is not rounded up. */
const gas = name => ({
  label: GAS_NAMES[name],
  of: ({ air }) => (name === 'oxygen' ? Math.floor(air[name]) : air[name]),
  ends: law => [0, ROOM * Math.max(law.start[name], law.enough[name], ...(measureOf(law, name) ?? []))],
});
/** Each quantity: its name, how much there is, the ends of its bar. */
const GAUGES = {
  heat: { label: it`calore`, of: warmth, ends: () => [COLDEST, HOTTEST], unit: '°' },
  iron: { label: GAS_NAMES.iron, of: ({ iron }) => iron, ends: ({ iron }) => [0, iron] },
  clouds: { label: GAS_NAMES.clouds, of: ({ clouds }) => clouds, ends: () => [0, 10] },
  ...{ oxygen: gas('oxygen'), carbon: gas('carbon'), methane: gas('methane'), salts: gas('salts') },
};
/** The goals that ask something of a quantity, whose measures are marked on its bar. */
const ASKED = { heat: ['warm', 'cool', 'mild'], oxygen: ['air'], carbon: ['carbon'] };
const limitsOf = (law, name) => (ASKED[name] ?? []).flatMap(goal => measureOf(law, goal) ?? []);

const PATHS = {
  alive: 'M4 20q4-7 9-7t9 7zM4 24h18M13 13V6M13 8q4-4 7 0M13 8q-4-4-7 0',
  first: 'M5 21h16M6 18L4.5 8.5l5 3.5L13 5.5l3.5 6.5 5-3.5L20 18z',
  all: 'M8 9a3 3 0 1 0 .1 0M18 9a3 3 0 1 0 .1 0M13 16a3 3 0 1 0 .1 0M3 24q10 3 20 0',
  many: 'M7 7a2 2 0 1 0 .1 0M13 5a2 2 0 1 0 .1 0M19 7a2 2 0 1 0 .1 0M7 14a2 2 0 1 0 .1 0M13 12a2 2 0 1 0 .1 0M19 14a2 2 0 1 0 .1 0M4 23h18',
  lands: 'M9 4l5 3v6l-5 3-5-3V7zM18 11l5 3v6l-5 3-5-3',
  merged: 'M10 7a6.5 6.5 0 1 0 .1 0M16 7a6.5 6.5 0 1 0 .1 0',
  air: 'M4 10h11a3.5 3.5 0 1 0-3.5-3.5M4 15h15a3.5 3.5 0 1 1-3.5 3.5M4 20h7',
  carbon: 'M20 5Q8 5 6 13t2 9M20 5q1 13-8 14M8 19q3-6 8-9',
  warm: 'M13 9a4 4 0 1 0 .1 0M13 3v2M13 21v2M3 13h2M21 13h2M6 6l1.4 1.4M18.6 18.6L20 20M6 20l1.4-1.4M18.6 7.4L20 6',
  cool: 'M13 3v20M4.5 8l17 10M4.5 18l17-10M13 7l-3-3M13 7l3-3M13 19l-3 3M13 19l3 3',
  mild: 'M10 15V6a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M13 10v8',
  clear: 'M13 4q6 7 6 12a6 6 0 0 1-12 0q0-5 6-12zM10 17q1 3 4 3',
};
/** The figure of a seal. */
export const sealed = name =>
  svg('svg', { viewBox: '0 0 26 26', 'aria-hidden': 'true' }, svg('path', { d: PATHS[name] }));

function gauge(name) {
  const [value, next] = [el('b'), el('span', { class: 'next' })];
  const [bar, ghost] = [el('i', { class: 'level' }), el('i', { class: 'ghost' })];
  const marks = el('span', { class: 'limits' });
  const node = el(
    'div',
    { class: `meter ${name}` },
    el('small', {}, GAUGES[name].label),
    el('span', { class: 'value' }, value, next),
    el('span', { class: 'bar', 'aria-hidden': 'true' }, ghost, bar, marks),
  );
  return { name, ...GAUGES[name], node, value, next, bar, ghost, marks };
}
export class Meters {
  constructor() {
    this.gauges = el('div', { class: 'gauges' });
    this.sign = el('p', { class: 'sign' });
    this.seals = el('ul', { class: 'seals', 'aria-label': it`Sigilli` });
    this.node = el(
      'div',
      { class: 'meters', hidden: true },
      this.gauges,
      el('div', { class: 'signs' }, this.sign, this.seals),
    );
  }
  /** The meters of an island with these laws. */
  build(law) {
    this.law = law;
    this.parts = law.gauges.map(gauge);
    this.gauges.replaceChildren(...this.parts.map(({ node }) => node));
    this.marks = law.goals.map(([name]) => el('li', { data: { seal: name } }, sealed(name), el('span')));
    this.seals.replaceChildren(...this.marks);
  }
  show(match) {
    const { law } = match;
    this.node.hidden = !law.id;
    if (!law.id) return;
    if (this.law !== law) this.build(law);
    const after = match.over ? match : awaited(match);
    for (const { name, of, ends, unit = '', value, next, bar, ghost, marks } of this.parts) {
      const [low, high] = ends(law);
      const share = v => `${100 * Math.min(1, Math.max(0, (v - low) / (high - low)))}%`;
      const [now, then] = [of(match), of(after)];
      value.textContent = number(now, 0) + unit;
      next.textContent = number(now, 0) === number(then, 0) ? '' : `→ ${number(then, 0)}${unit}`;
      bar.style.width = share(now);
      ghost.style.width = share(Math.max(now, then));
      marks.replaceChildren(
        ...limitsOf(law, name).map(limit => {
          const mark = el('i');
          mark.style.left = share(limit);
          return mark;
        }),
      );
    }
    const { label, about } = SIGN_WORDS[law.signs[Math.min(match.turn, law.turns - 1)]];
    this.sign.replaceChildren(el('b', {}, label), ` ${about}`);
    this.sign.hidden = Boolean(match.over);
    const mine = held(match);
    law.goals.forEach(([name], i) => {
      const [node, has, text] = [this.marks[i], mine.includes(name), GOAL_WORDS[name].label];
      node.classList.toggle('held', has);
      node.lastChild.textContent = text;
      node.setAttribute('aria-label', `${text}: ${has ? it`ora sì` : it`non ancora`}`);
    });
  }
}
