// What is common to everybody: the temperature between the two limits, where the turn is taking it, and what is in the air.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { breathe } from './breath.mjs';
import { COLDEST, GASES, HOTTEST, warmth } from './rules.mjs';
import { GAS_NAMES } from './words.mjs';

const [WIDTH, FULL, MARGIN] = [290, 45, 6]; // the width of the drawing, the units of a full bar, degrees beyond the limits
const along = degrees =>
  (WIDTH * (Math.min(HOTTEST + MARGIN, Math.max(COLDEST - MARGIN, degrees)) - COLDEST + MARGIN)) /
  (HOTTEST - COLDEST + 2 * MARGIN);
const BARS = [...GASES, 'clouds'];
const [LEFT, TOP, STEP] = [78, 74, 20];
const signed = value => (value > 0 ? '+' : '') + number(value, 1);

/** The temperature at the end of the turn, if nobody did anything else and the volcano kept quiet. */
export const foreseen = match => (match.over ? warmth(match) : warmth(breathe(match, null)));

export class Air {
  constructor() {
    this.needle = svg('path', { class: 'needle' });
    this.next = svg('path', { class: 'next' });
    this.wish = svg('path', { class: 'wish' });
    this.bars = BARS.map((gas, i) =>
      svg('rect', { class: `bar ${gas}`, x: LEFT, y: TOP + STEP * i, height: 11 }),
    );
    const limit = degrees => svg('text', { class: 'limit', x: along(degrees), y: 46 }, `${degrees}°`);
    this.amounts = BARS.map((_, i) => svg('text', { x: LEFT, y: TOP + 10 + STEP * i }));
    this.drawing = svg(
      'svg',
      { class: 'air-of-game', viewBox: `0 0 ${WIDTH} ${TOP + STEP * BARS.length}`, 'aria-hidden': 'true' },
      svg('rect', { class: 'scale', x: 0, y: 16, width: WIDTH, height: 14 }),
      svg('rect', {
        class: 'safe',
        x: along(COLDEST),
        y: 16,
        width: along(HOTTEST) - along(COLDEST),
        height: 14,
      }),
      limit(COLDEST),
      limit(HOTTEST),
      this.next,
      this.wish,
      this.needle,
      BARS.map((gas, i) =>
        svg('text', { class: 'end', x: LEFT - 6, y: TOP + 10 + STEP * i }, GAS_NAMES[gas]),
      ),
      this.bars,
      this.amounts,
    );
    this.words = el('p', { class: 'about' });
    this.node = el('div', {}, this.drawing, this.words);
  }
  /** species: whose preferred temperature is marked, or null. */
  show(match, species) {
    const [now, then] = [warmth(match), foreseen(match)];
    const [x, y] = [along(now), along(then)];
    const way = Math.sign(y - x);
    this.needle.setAttribute('d', `M${x} 10V36`);
    this.next.setAttribute(
      'd',
      Math.abs(y - x) < 9 ? '' : `M${x} 23H${y - 5 * way}m${-3 * way} -5l${8 * way} 5l${-8 * way} 5`,
    );
    const best = species === null ? null : along(match.best[species]);
    this.wish.setAttribute('d', best === null ? '' : `M${best - 5} 8l5 7l5 -7z`);
    BARS.forEach((gas, i) => {
      const amount = gas === 'clouds' ? match.clouds : match.air[gas];
      const wide = (WIDTH - LEFT - 34) * Math.min(1, amount / FULL);
      this.bars[i].setAttribute('width', (1 + wide).toFixed(1));
      this.amounts[i].setAttribute('x', LEFT + wide + 7);
      this.amounts[i].textContent = number(amount, 0);
    });
    this.words.textContent = match.over
      ? it`La temperatura è di ${number(now, 1)} gradi.`
      : it`La temperatura è di ${number(now, 1)} gradi. Se il turno finisse ora cambierebbe di ${signed(then - now)}.`;
  }
}
