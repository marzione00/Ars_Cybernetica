// The time of a board under the hand of the reader: how many places are alive in each state that is kept, and a cursor
// that goes back to any of them.
import { el, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { percent, whole } from '../common/numbers.mjs';

const [WIDE, HIGH] = [1000, 100];
const LEAST = 120; // states that the line has room for, at least
const HEAD = 1.15; // what stands above the highest point
const ASH = { square: 0.029, hexagon: 0.018 }; // the share that usually remains: chapter 4

export class Timeline {
  /** back(i): the reader wants to see the state i. */
  constructor(back) {
    this.line = svg('path', { class: 'course' });
    this.under = svg('path', { class: 'under' });
    this.level = svg('path', { class: 'level' });
    this.name = el('span', { class: 'ash', 'aria-hidden': 'true' }, it`le ceneri`);
    this.cursor = el('input', {
      type: 'range',
      min: 0,
      value: 0,
      'aria-label': it`Torna a una generazione passata`,
    });
    this.cursor.addEventListener('input', () => back(Number(this.cursor.value)));
    this.node = el(
      'div',
      { class: 'timeline' },
      svg(
        'svg',
        { viewBox: `0 0 ${WIDE} ${HIGH}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' },
        this.under,
        this.level,
        this.line,
      ),
      this.name,
      this.cursor,
    );
  }
  /** usual: whether the rule is that of the chapter, for which the level of the ash is known. */
  show({ states, at, board }, usual) {
    const long = Math.max(LEAST, states.length - 1);
    const ash = ASH[board.lattice] * board.room;
    const top = Math.max(1, ash * 1.4, ...states.map(({ living }) => living)) * HEAD;
    const y = living => (HIGH * (1 - living / top)).toFixed(1);
    const x = i => ((WIDE * i) / long).toFixed(1);
    const path = states.map(({ living }, i) => `${x(i)} ${y(living)}`).join('L');
    this.line.setAttribute('d', `M${path}h.1`);
    this.under.setAttribute('d', `M0 ${HIGH}L${path}V${HIGH}z`);
    this.level.setAttribute('d', usual ? `M0 ${y(ash)}H${WIDE}` : '');
    this.name.hidden = !usual;
    const { t, living } = states[at];
    const told = it`generazione ${whole(t)}, ${percent(living / board.room, 1)} dei posti`;
    Object.assign(this.cursor, { max: long, value: at });
    this.cursor.setAttribute('aria-valuetext', told);
  }
}
