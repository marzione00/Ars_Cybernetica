// What the reader holds: a single stone, or a figure that can be turned, reflected and laid as many times as one likes.
// The figures come from the gallery, from the pavement or from the reader's own collection.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { FORMS, centred, mirrored, read, shape, turned } from '../system/forms.mjs';
import { collection, keep } from './collection.mjs';
import { picture } from './picture.mjs';
import { GALLERY, NAMES } from './words.mjs';

export class Hand {
  /** changed(hand): the reader has taken a figure, or laid it down: its points, and its name in the gallery. */
  constructor(changed) {
    Object.assign(this, { changed, points: null, lattice: 'hexagon', picking: false, offered: null });
    this.kept = collection();
    this.list = el('ul', { class: 'forms' });
    this.own = el('ul', { class: 'forms' });
    this.about = el('p', { class: 'about' });
    // What is not offered with a figure that a challenge has put in the hand.
    this.loose = [button(it`Conserva`, () => this.keep()), button(it`Posa la mano`, () => this.take(null))];
    this.tools = el(
      'div',
      { class: 'tools', role: 'group', 'aria-label': it`La figura in mano` },
      button(it`Gira`, () => this.change(points => points.map(point => turned(this.lattice, point)))),
      button(it`Rifletti`, () => this.change(points => points.map(mirrored))),
      this.loose,
    );
    this.pick = button(it`Prendi una figura dal selciato`, () => this.choose(!this.picking), {
      'aria-pressed': 'false',
    });
    this.title = el('h2', {}, it`La mia raccolta`);
    this.node = el(
      'div',
      { class: 'hand' },
      this.about,
      this.tools,
      this.list,
      this.pick,
      this.title,
      this.own,
    );
    this.show();
  }
  /** The board has changed its places: the figures of one do not fit the other. */
  suit(lattice) {
    this.lattice = lattice;
    this.take(null);
  }
  /** The forms that a challenge gives, [name, how many are left], in place of all the others; null: there is no challenge. */
  offer(list) {
    const left = list?.filter(([, many]) => many) ?? [];
    const named = left.some(([name]) => name === this.name);
    this.offered = list;
    if (list && !named) {
      const [first] = left[0] ?? [null];
      Object.assign(this, { points: first && shape(this.lattice, first), name: first, picking: false });
    }
    this.show();
    this.changed(this);
  }
  take(points, name = null) {
    Object.assign(this, { points, name, picking: false });
    this.show();
    this.changed(this);
  }
  change(by) {
    this.points = by(this.points);
    this.show();
    this.changed(this);
  }
  choose(picking) {
    this.picking = picking;
    if (picking) this.points = this.name = null;
    this.show();
    this.changed(this);
  }
  keep() {
    this.kept = keep(this.lattice, this.points);
    this.show();
  }
  card(points, label, name, many = null) {
    const chosen = Boolean(name) && this.name === name;
    return el(
      'li',
      {},
      el(
        'button',
        {
          type: 'button',
          'aria-pressed': String(chosen),
          onclick: () => (chosen ? this.take(null) : this.take(points, name)),
        },
        picture(this.lattice, points),
        el('span', {}, label),
        many && el('small', {}, `× ${many}`),
      ),
    );
  }
  show() {
    const { lattice, points, name, picking, offered } = this;
    this.tools.hidden = !points;
    this.pick.setAttribute('aria-pressed', String(picking));
    this.about.textContent = picking
      ? it`Si tocchi una figura sul selciato: entra nella mano con tutti i sassi che la toccano.`
      : name
        ? GALLERY[lattice][name]
        : points
          ? it`La figura si posa toccando il selciato.`
          : it`Con la mano vuota ogni tocco posa un sasso, o lo toglie.`;
    const own = this.kept.filter(one => one.lattice === lattice);
    const all = Object.keys(FORMS[lattice]).filter(one => GALLERY[lattice][one]);
    const names = offered ?? all.map(one => [one, null]);
    for (const one of [...this.loose, this.pick, this.about]) one.hidden = Boolean(offered);
    this.title.hidden = this.own.hidden = Boolean(offered) || !own.length;
    this.list.replaceChildren(
      ...names
        .filter(([, many]) => many !== 0)
        .map(([one, many]) => this.card(shape(lattice, one), NAMES[lattice][one], one, many)),
    );
    this.own.replaceChildren(
      ...own.map(({ code }, i) => this.card(centred(read(code)), String(i + 1), 'own-' + i)),
    );
    if (name?.startsWith('own-'))
      this.about.textContent = it`Una figura della raccolta, conservata in questo browser.`;
  }
}
