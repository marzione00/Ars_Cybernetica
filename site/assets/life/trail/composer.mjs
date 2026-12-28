// The bench on which a reader composes a challenge for others: what is given, what is lit, what is asked. It can be sent only
// after whoever has composed it has also solved it.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { slider } from '../../machine/controls.mjs';
import { menu } from '../../play/page.mjs';
import { straight } from '../../system/forms.mjs';
import { ASKED, MOST, ROOM, taskOf } from './composed.mjs';

const GOAL_NAMES = {
  reach: it`raggiungere i posti accesi`,
  drawn: it`disegnare la figura accesa`,
  empty: it`lasciare il selciato vuoto`,
  cycle: it`ritornare ogni tante generazioni`,
  lasts: it`durare tante generazioni`,
};
/** What a composed challenge asks, in words. */
export function chargeOf({ stones, goal }) {
  const [[name, wanted]] = Object.entries(goal);
  const asks = {
    reach: it`raggiungere almeno uno dei posti accesi`,
    drawn: it`ottenere esattamente la figura accesa in una delle generazioni che seguono`,
    empty: it`lasciare il selciato vuoto`,
    cycle: it`ottenere un selciato che ritorni ogni ${wanted} generazioni`,
    lasts: it`far durare il cambiamento almeno ${wanted} generazioni`,
  };
  const limit = stones === 1 ? it`Con un sasso solo` : it`Con non più di ${stones} sassi`;
  return {
    title: it`Una sfida composta`,
    text: `${limit}, ${asks[name]}.`,
    done: it`La sfida è risolta.`,
  };
}

export class Composer {
  /** prepare(task): the page makes an empty board, { board, middle }; sign(marked); laid(); try(task); leave(). */
  constructor(page) {
    Object.assign(this, { page, open: false, brush: 'given', lattice: 'hexagon', name: 'reach' });
    Object.assign(this, { wanted: 6, stones: 4, given: [], lit: [] });
    this.node = el('div', { class: 'trail' });
  }
  begin() {
    this.open = true;
    Object.assign(this, this.page.prepare({ lattice: this.lattice, room: ROOM }));
    this.show();
    this.draw();
  }
  close() {
    this.open = false;
  }
  /** Puts on the board what has been composed so far: the lists are of points around the middle. */
  draw() {
    const { board } = this;
    board.clear();
    for (const place of this.given) board.set(place, true);
    this.page.sign({ lit: ASKED[this.name].lit ? this.lit : [] });
    this.page.laid();
    this.ready.disabled = !this.sound;
  }
  /** Whether there is something to be asked. */
  get sound() {
    return ASKED[this.name].lit ? this.lit.length > 0 : this.name !== 'empty' || this.given.length > 0;
  }
  choose(name) {
    const { lit, most = this.wanted } = ASKED[name];
    Object.assign(this, { name, brush: lit ? this.brush : 'given', wanted: Math.min(this.wanted, most) });
  }
  press(place) {
    const { brush } = this;
    const there = this[brush].includes(place);
    this[brush] = there ? this[brush].filter(one => one !== place) : [...this[brush], place];
    this.draw();
  }
  /** The challenge as it is now. */
  get task() {
    const { board, middle, lattice, stones, name, wanted } = this;
    const at = place => straight(lattice, [place % board.wide, Math.floor(place / board.wide)]);
    const [a, b] = at(middle);
    const points = places => places.map(at).map(([x, y]) => [x - a, y - b]);
    return taskOf({ lattice, stones, given: points(this.given), lit: points(this.lit), name, wanted });
  }
  brushes() {
    const names = { given: it`Sassi dati`, lit: it`Posti accesi` };
    const list = Object.entries(names).map(([name, label]) =>
      button(
        label,
        () => {
          this.brush = name;
          this.show();
          this.draw();
        },
        { 'aria-pressed': String(this.brush === name), disabled: name === 'lit' && !ASKED[this.name].lit },
      ),
    );
    return el('div', { class: 'tools', role: 'group', 'aria-label': it`Che cosa si posa` }, list);
  }
  show() {
    const { most } = ASKED[this.name];
    const again = change => value => {
      change(value);
      this.show();
      this.draw();
    };
    this.ready = button(it`Mettila alla prova`, () => this.page.try(this.task), { class: 'primary' });
    this.node.replaceChildren(
      ...[
        el('h2', {}, it`Componi una sfida`),
        el(
          'p',
          { class: 'about' },
          it`Si posino i sassi che il lettore troverà e si accendano i posti che dovrà raggiungere. La sfida si può mandare dopo averla risolta.`,
        ),
        this.brushes(),
        el(
          'div',
          { class: 'choices' },
          menu(
            it`Posti`,
            [
              ['hexagon', it`esagoni`],
              ['square', it`quadrati`],
            ],
            value => {
              Object.assign(this, { lattice: value, given: [], lit: [] });
              this.begin();
            },
            this.lattice,
          ),
          menu(
            it`Si chiede di`,
            Object.entries(GOAL_NAMES),
            again(value => this.choose(value)),
            this.name,
          ),
        ),
        most &&
          slider({
            label: it`Quante generazioni`,
            ...{ min: 1, max: most, step: 1, value: this.wanted, show: whole },
            change: value => (this.wanted = value),
          }),
        slider({
          label: it`Sassi che si possono posare`,
          ...{ min: 1, max: MOST, step: 1, value: this.stones, show: whole },
          change: value => (this.stones = value),
        }),
        el(
          'div',
          { class: 'tools' },
          this.ready,
          button(it`Svuota tutto`, () => {
            Object.assign(this, { given: [], lit: [] });
            this.draw();
          }),
          button(it`Tutte le sfide`, () => this.page.leave()),
        ),
      ].filter(Boolean),
    );
  }
}
