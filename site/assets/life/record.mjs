// How many places are alive, generation after generation: the last six hundred, with the level of the ash.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { percent, whole } from '../common/numbers.mjs';

const [WIDE, HIGH, LEFT, FOOT, HEAD] = [560, 170, 46, 136, 22];
const SEEN = 600; // generations
const ASH = { square: 0.029, hexagon: 0.018 }; // chapter 4
const TOPS = [0.05, 0.1, 0.2, 0.5, 1]; // the shares that can stand at the top

export class Record {
  constructor() {
    this.line = svg('path', { class: 'course' });
    this.level = svg('path', { class: 'level' });
    this.names = [
      svg('text', { x: LEFT - 6, y: HEAD + 5, 'text-anchor': 'end' }),
      svg('text', { x: LEFT, y: FOOT + 20 }),
      svg('text', { x: WIDE, y: FOOT + 20, 'text-anchor': 'end' }),
      svg('text', { class: 'ash', x: WIDE - 2, 'text-anchor': 'end' }, it`le ceneri`),
    ];
    this.node = svg(
      'svg',
      {
        class: 'record',
        viewBox: `0 0 ${WIDE} ${HIGH}`,
        role: 'img',
        'aria-label': it`La quota dei posti occupati nelle ultime generazioni; una linea tratteggiata indica quella che resta di solito`,
      },
      svg('path', { class: 'axis', d: `M${LEFT} ${HEAD}V${FOOT}H${WIDE}` }),
      svg('text', { x: LEFT, y: 12 }, it`quota dei posti occupati`),
      this.level,
      this.line,
      this.names,
    );
  }
  begin(board) {
    this.shares = [];
    this.lattice = board.lattice;
    this.places = board.cells.length;
    this.add(board.living);
  }
  add(living) {
    this.shares.push(living / this.places);
    if (this.shares.length > SEEN + 1) this.shares.shift();
  }
  /** t is the generation of the last share. */
  show(t) {
    const { shares } = this;
    const most = Math.max(...shares);
    const top = TOPS.find(one => one >= most);
    const long = Math.max(60, shares.length - 1);
    const at = (share, i) =>
      `${(LEFT + ((WIDE - LEFT) * i) / long).toFixed(1)} ${(FOOT - ((FOOT - HEAD) * share) / top).toFixed(1)}`;
    this.line.setAttribute('d', 'M' + shares.map(at).join('L') + (shares.length > 1 ? '' : 'h1'));
    const ash = ASH[this.lattice];
    this.level.setAttribute('d', `M${at(ash, 0)}H${WIDE}`);
    const texts = [percent(top, 0), whole(t - shares.length + 1), whole(t - shares.length + 1 + long)];
    texts.forEach((text, i) => {
      this.names[i].textContent = text;
    });
    this.names[3].setAttribute('y', FOOT - ((FOOT - HEAD) * ash) / top - 6);
  }
}
