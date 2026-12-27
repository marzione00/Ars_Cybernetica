// The museum: a place for every period, with the smallest figure that has it, alive. Those that the reader has kept on the
// island are recognised, and fill the places that are still empty.
import { el } from '../common/dom.mjs';
import { EN, it } from '../common/i18n.mjs';
import { whole } from '../common/numbers.mjs';
import { attend, lay } from '../play/page.mjs';
import { bent, centred, covered, read } from '../system/forms.mjs';
import { Board, LATTICES } from '../system/life.mjs';
import { addressOf } from './address.mjs';
import { Alive } from './alive.mjs';
import { collection } from './collection.mjs';
import { PERIODS } from './periods.mjs';

const PLACES = 20; // the periods that have a place even when it is empty
const WAITED = 400; // generations in which a figure of the reader must come back
const ROOM = 10; // places left around a figure

const alive = new Alive();
const island = EN ? 'game-of-life.html' : 'gioco-della-vita.html';

/** A board just large enough for a figure and for what it becomes. */
function boardOf(code) {
  const points = centred(read(code));
  const spread = Math.max(
    ...points
      .map(point => bent('hexagon', point))
      .flat()
      .map(Math.abs),
  );
  const side = Math.ceil(spread + ROOM) * 2;
  const board = new Board('hexagon', side);
  for (const place of covered(board, points, board.at(side >> 1, (side >> 2) * 2))) board.set(place, true);
  return board;
}
/** After how many generations a figure is the same again, in the same place; null if it is not within the time given. */
function periodOf(code) {
  const board = boardOf(code);
  const first = board.cells.slice();
  for (let t = 1; t <= WAITED; t++) {
    board.step();
    if (first.every((v, i) => v === board.cells[i])) return t;
  }
  return null;
}
/** The figures of the reader that have a period of their own: { period: code }. */
function mine() {
  const found = {};
  for (const { lattice, code } of collection()) {
    const period = lattice === 'hexagon' ? periodOf(code) : null;
    if (period && !PERIODS[period]) found[period] = code;
  }
  return found;
}
function place(period, code, own) {
  const title = el('strong', {}, it`periodo ${whole(period)}`);
  if (!code)
    return el(
      'li',
      { class: 'empty' },
      title,
      el('span', {}, period === 1 ? it`Nessuna figura può stare ferma.` : it`Nessuna figura trovata.`),
    );
  const canvas = el('canvas', {
    role: 'img',
    'aria-label': it`La figura di periodo ${whole(period)}, in moto`,
  });
  alive.show(canvas, boardOf(code));
  const stones = read(code).length;
  return el(
    'li',
    { class: own ? 'own' : null },
    canvas,
    title,
    el(
      'span',
      {},
      own ? it`${whole(stones)} sassi, dalla raccolta di chi legge` : it`${whole(stones)} sassi`,
    ),
    el('a', { href: island + addressOf('hexagon', LATTICES.hexagon.rule, code) }, it`Portala sull’isola`),
  );
}
const own = mine();
const last = Math.max(PLACES, ...[PERIODS, own].flatMap(list => Object.keys(list)).map(Number));
const all = Array.from({ length: last }, (_, i) => i + 1).filter(n => n <= PLACES || PERIODS[n] || own[n]);
lay(
  'museum',
  el(
    'ul',
    { class: 'museum' },
    all.map(n => place(n, PERIODS[n] ?? own[n], !PERIODS[n] && Boolean(own[n]))),
  ),
);
attend({
  dress: () => alive.again(),
  room: () => document.documentElement.clientWidth,
  renew: () => alive.again(),
});
document.documentElement.dataset.ready = 'true';
