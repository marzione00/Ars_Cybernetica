// What a scenario asks the reader to keep an eye on, always in sight: the heat, the oxygen, the iron and the methane with
// where the turn is taking them, what the volcano and the sea are about to do, and the seals held until now.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { awaited } from './breath.mjs';
import { SEALS, held } from './goals.mjs';
import { COLDEST, HOTTEST, warmth } from './rules.mjs';
import { SEAL_WORDS, SIGN_WORDS } from './tale.mjs';

/** Each quantity: its name, how much there is, the ends of its bar, and the limits that matter. */
const METERS = {
  heat: {
    label: it`calore`,
    of: warmth,
    ends: () => [COLDEST, HOTTEST],
    limits: () => [],
    unit: '°',
  },
  oxygen: {
    label: it`ossigeno`,
    of: ({ air }) => Math.floor(air.oxygen), // a goal that is almost reached is not reached
    ends: ({ breathable }) => [0, breathable * 1.6],
    limits: ({ breathable }) => [breathable],
  },
  iron: { label: it`ferro`, of: ({ iron }) => iron, ends: law => [0, law.iron], limits: () => [] },
  methane: {
    label: it`metano`,
    of: ({ air }) => air.methane,
    ends: ({ start }) => [0, start.methane * 1.2],
    limits: () => [],
  },
};
const PATHS = {
  alive: 'M4 20q4-7 9-7t9 7zM4 24h18M13 13V6M13 8q4-4 7 0M13 8q-4-4-7 0',
  air: 'M4 10h11a3.5 3.5 0 1 0-3.5-3.5M4 15h15a3.5 3.5 0 1 1-3.5 3.5M4 20h7',
  first: 'M5 21h16M6 18L4.5 8.5l5 3.5L13 5.5l3.5 6.5 5-3.5L20 18z',
};
/** The figure of a seal. */
export const sealed = name =>
  svg('svg', { viewBox: '0 0 26 26', 'aria-hidden': 'true' }, svg('path', { d: PATHS[name] }));

export class Meters {
  constructor() {
    this.parts = Object.entries(METERS).map(([name, about]) => {
      const [value, next] = [el('b'), el('span', { class: 'next' })];
      const [bar, ghost] = [el('i', { class: 'level' }), el('i', { class: 'ghost' })];
      const marks = el('span', { class: 'limits' });
      const node = el(
        'div',
        { class: `meter ${name}` },
        el('small', {}, about.label),
        el('span', { class: 'value' }, value, next),
        el('span', { class: 'bar', 'aria-hidden': 'true' }, ghost, bar, marks),
      );
      return { ...about, node, value, next, bar, ghost, marks };
    });
    this.sign = el('p', { class: 'sign' });
    this.seals = SEALS.map(name => el('li', { data: { seal: name } }, sealed(name), el('span')));
    this.node = el(
      'div',
      { class: 'meters', hidden: true },
      el(
        'div',
        { class: 'gauges' },
        this.parts.map(({ node }) => node),
      ),
      el(
        'div',
        { class: 'signs' },
        this.sign,
        el('ul', { class: 'seals', 'aria-label': it`Sigilli` }, this.seals),
      ),
    );
  }
  show(match) {
    const { law } = match;
    this.node.hidden = !law.id;
    if (!law.id) return;
    const after = match.over ? match : awaited(match);
    for (const { of, ends, limits, unit = '', value, next, bar, ghost, marks } of this.parts) {
      const [low, high] = ends(law);
      const share = v => `${100 * Math.min(1, Math.max(0, (v - low) / (high - low)))}%`;
      const [now, then] = [of(match), of(after)];
      value.textContent = number(now, 0) + unit;
      next.textContent = number(now, 0) === number(then, 0) ? '' : `→ ${number(then, 0)}${unit}`;
      bar.style.width = share(now);
      ghost.style.width = share(Math.max(now, then));
      marks.replaceChildren(
        ...limits(law).map(limit => {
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
    this.seals.forEach((node, i) => {
      const has = mine.includes(SEALS[i]);
      node.classList.toggle('held', has);
      node.lastChild.textContent = SEAL_WORDS[SEALS[i]].label;
      node.setAttribute('aria-label', `${SEAL_WORDS[SEALS[i]].label}: ${has ? it`ora sì` : it`non ancora`}`);
    });
  }
}
