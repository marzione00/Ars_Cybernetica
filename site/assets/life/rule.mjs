// The switches of the rule: beside how many neighbours a place is born, and beside how many it stays.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { LATTICES } from '../system/life.mjs';

const listed = list => (list.length ? list.join(', ') : '–');
/** A rule in words. */
export const told = ({ birth, stay }) =>
  it`Nasce accanto a ${listed(birth)}. Resta accanto a ${listed(stay)}.`;
/** Whether a board follows the rule of the chapter. */
export const usual = ({ lattice, rule }) =>
  String([rule.birth, rule.stay]) === String(Object.values(LATTICES[lattice].rule));

export class Switches {
  /** change(rule): the reader has moved a switch. */
  constructor(change) {
    this.change = change;
    this.node = el('div', { class: 'rule' });
  }
  row(name, label, from) {
    const { rule, lattice } = this;
    const many = LATTICES[lattice].near(0).length;
    const flip = k => {
      const list = rule[name].includes(k) ? rule[name].filter(one => one !== k) : [...rule[name], k].sort();
      const place = [...this.node.querySelectorAll('button')].indexOf(document.activeElement);
      this.change({ ...rule, [name]: list });
      this.node.querySelectorAll('button')[place]?.focus();
    };
    return el(
      'div',
      { role: 'group', 'aria-label': label },
      el('span', {}, label),
      Array.from({ length: many + 1 - from }, (_, i) => i + from).map(k =>
        button(whole(k), () => flip(k), { 'aria-pressed': String(rule[name].includes(k)), class: 'count' }),
      ),
    );
  }
  show({ rule, lattice }) {
    Object.assign(this, { rule, lattice });
    this.node.replaceChildren(
      this.row('birth', it`Nasce accanto a`, 1),
      this.row('stay', it`Resta accanto a`, 0),
    );
  }
}
