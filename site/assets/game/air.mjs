// What is common to everybody: the temperature between the two limits, where the turn is taking it, and what is in the air.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { awaited } from './breath.mjs';
import { COLDEST, GASES, HOTTEST, SPECIES, warmth } from './rules.mjs';
import { GAS_NAMES } from './words.mjs';

const [WIDTH, FULL, MARGIN] = [290, 45, 6]; // the width of the drawing, the units of a full bar, degrees beyond the limits
const along = degrees =>
  (WIDTH * (Math.min(HOTTEST + MARGIN, Math.max(COLDEST - MARGIN, degrees)) - COLDEST + MARGIN)) /
  (HOTTEST - COLDEST + 2 * MARGIN);
const [LEFT, TOP, STEP] = [78, 74, 20];
const signed = value => (value > 0 ? '+' : '') + number(value, 1);
/** The things that change on an island with these laws: the gases that someone lives of, the clouds, the iron. */
const barsOf = ({ present, iron }) => {
  const exchanged = new Set(present.flatMap(species => [SPECIES[species].eats, SPECIES[species].gives]));
  return [...GASES, 'clouds'].filter(gas => exchanged.has(gas)).concat(iron ? 'iron' : []);
};
const amountOf = (match, name) =>
  name === 'clouds' ? match.clouds : name === 'iron' ? match.iron : match.air[name];

/** The temperature at the end of the turn, if nobody did anything else. */
export const foreseen = match => (match.over ? warmth(match) : warmth(awaited(match)));

export class Air {
  constructor() {
    this.words = el('p', { class: 'about' });
    this.node = el('div', {}, this.words);
  }
  /** The drawing for an island with these laws. */
  draw(law) {
    this.law = law;
    this.drawing?.remove();
    this.names = barsOf(law);
    this.needle = svg('path', { class: 'needle' });
    this.next = svg('path', { class: 'next' });
    this.wish = svg('path', { class: 'wish' });
    this.bars = this.names.map((name, i) =>
      svg('rect', { class: `bar ${name}`, x: LEFT, y: TOP + STEP * i, height: 11 }),
    );
    const limit = degrees => svg('text', { class: 'limit', x: along(degrees), y: 46 }, `${degrees}°`);
    this.amounts = this.names.map((_, i) => svg('text', { x: LEFT, y: TOP + 10 + STEP * i }));
    this.drawing = svg(
      'svg',
      {
        class: 'air-of-game',
        viewBox: `0 0 ${WIDTH} ${TOP + STEP * this.names.length}`,
        'aria-hidden': 'true',
      },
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
      this.names.map((name, i) =>
        svg('text', { class: 'end', x: LEFT - 6, y: TOP + 10 + STEP * i }, GAS_NAMES[name]),
      ),
      this.bars,
      this.amounts,
    );
    this.node.prepend(this.drawing);
  }
  /** species: whose preferred temperature is marked, or null. */
  show(match, species) {
    if (match.law !== this.law) this.draw(match.law);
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
    this.names.forEach((name, i) => {
      const amount = amountOf(match, name);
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
