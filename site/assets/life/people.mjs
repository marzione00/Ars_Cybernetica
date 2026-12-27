// Who lives on the board: the figures that are known, how many there are of each, and the others together.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { percent, whole } from '../common/numbers.mjs';
import { heads } from '../play/page.mjs';
import { census } from './census.mjs';
import { NAMES } from './words.mjs';

const COUNTED = 2e4; // living places: beyond them nobody counts who they are
const SHOWN = 8;

export class People {
  constructor() {
    this.rows = el('tbody');
    this.node = el(
      'table',
      {},
      el('caption', {}, it`Chi abita il selciato`),
      heads([it`figura`, it`quante`, it`quota`]),
      this.rows,
    );
  }
  show({ board, living }) {
    const list = living > COUNTED ? [] : census(board);
    const total = list.reduce((sum, [, many]) => sum + many, 0);
    const row = ([name, many]) =>
      el(
        'tr',
        {},
        el('th', { scope: 'row' }, name ? NAMES[board.lattice][name] : it`altre figure`),
        el('td', {}, whole(many)),
        el('td', {}, percent(many / total, 0)),
      );
    this.rows.replaceChildren(...list.slice(0, SHOWN).map(row));
  }
}
