// What is common to everybody: the temperature, between the two limits, and the three gases.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { COLDEST, GASES, HOTTEST, warmth } from './rules.mjs';
import { GAS_NAMES } from './words.mjs';

const [WIDTH, FULL] = [300, 40]; // the width of the drawing, and the units of a full bar
const along = degrees => (WIDTH * (degrees - COLDEST + 5)) / (HOTTEST - COLDEST + 10);

export class Air {
  constructor() {
    this.needle = svg('path', { class: 'needle' });
    this.wish = svg('path', { class: 'wish' });
    this.text = svg('text', { class: 'degrees', y: 14 });
    this.bars = GASES.map((gas, i) =>
      svg('rect', { class: `bar ${gas}`, x: 90, y: 62 + 22 * i, height: 12 }),
    );
    this.amounts = GASES.map((_, i) => svg('text', { x: 84, y: 73 + 22 * i, class: 'end' }, ''));
    const limit = degrees => svg('text', { class: 'limit', x: along(degrees), y: 52 }, `${degrees}°`);
    this.drawing = svg(
      'svg',
      { class: 'air-of-game', viewBox: `0 0 ${WIDTH} 128`, role: 'img', 'aria-label': it`L’aria dell’isola` },
      svg('rect', { class: 'scale', x: 0, y: 24, width: WIDTH, height: 14 }),
      svg('rect', {
        class: 'safe',
        x: along(COLDEST),
        y: 24,
        width: along(HOTTEST) - along(COLDEST),
        height: 14,
      }),
      limit(COLDEST),
      limit(HOTTEST),
      this.wish,
      this.needle,
      this.text,
      this.bars,
      this.amounts,
    );
    this.words = el('p', { class: 'sr-only' });
    this.node = el('div', {}, this.drawing, this.words);
  }
  /** wish: the temperature that the species of the reader prefers. */
  show(match, wish) {
    const now = warmth(match);
    const x = Math.max(4, Math.min(WIDTH - 4, along(now)));
    this.needle.setAttribute('d', `M${x} 18V44`);
    this.wish.setAttribute('d', `M${along(wish) - 5} 46l5 -7l5 7z`);
    this.text.setAttribute('x', Math.max(28, Math.min(WIDTH - 28, x)));
    this.text.textContent = `${number(now, 1)}°`;
    GASES.forEach((gas, i) => {
      const share = Math.min(1, match.gases[gas] / FULL);
      this.bars[i].setAttribute('width', (1 + 200 * share).toFixed(1));
      this.amounts[i].textContent = GAS_NAMES[gas];
    });
    this.words.textContent = `${it`Temperatura: ${number(now, 1)} gradi`}. ${GASES.map(gas => `${GAS_NAMES[gas]} ${number(match.gases[gas], 0)}`).join(', ')}.`;
  }
}
