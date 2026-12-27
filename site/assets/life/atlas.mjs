// The atlas: a map of the 8,192 rules of the game of life on hexagons, and the rule that the reader has chosen, at work.
// The numbers come from tools/atlas.mjs.
import { button, el } from '../common/dom.mjs';
import { EN, it } from '../common/i18n.mjs';
import { percent, whole } from '../common/numbers.mjs';
import { colours, sharpen } from '../play/canvas.mjs';
import { attend, lay } from '../play/page.mjs';
import { Board } from '../system/life.mjs';
import { generator } from '../system/random.mjs';
import { addressOf } from './address.mjs';
import { Alive } from './alive.mjs';
import { told } from './rule.mjs';

const LIMIT = 6000; // generations after which a rule was abandoned
const [LONG, SHORT] = [128, 64]; // rules along the two sides of the map
const ROW = Math.sqrt(3) / 2;
const NARROW = 620; // pixels: under them the map stands upright
const FIRST = [4, 40]; // the rule of chapter 4
/** Rules that are worth a visit, by their births and their stays. */
const PLACES = [
  [78, 70, it`Territori`],
  [94, 6, it`Continenti`],
  [98, 120, it`Dedalo`],
  [114, 61, it`Favo`],
  [16, 123, it`Scogli`],
  [94, 98, it`Corridoi`],
];
const SEVEN = [0, 1, 2, 3, 4, 5, 6];
const counts = mask => SEVEN.filter(i => (mask >> i) & 1);
const ruleOf = ([birth, stay]) => ({ birth: counts(birth), stay: counts(stay) });
/** The place of a set of numbers along a side of the map, and back: the lowest number weighs most. */
const reversed = mask => SEVEN.reduce((sum, i) => sum | (((mask >> i) & 1) << (6 - i)), 0);

const map = el('canvas', {
  class: 'map',
  tabindex: '0',
  role: 'application',
  'aria-label': it`La mappa delle regole. Le frecce passano da una regola a quella vicina`,
});
const sample = el('canvas', { class: 'sample', role: 'img', 'aria-label': it`La regola scelta, all’opera` });
const name = el('h2');
const facts = el('dl');
const bring = el('a', { class: 'button primary' }, it`Portala sull’isola`);
const alive = new Alive();
const island = EN ? 'game-of-life.html' : 'gioco-della-vita.html';
let [rules, chosen, layout] = [null, FIRST, null];

/** What became of a rule: { when, period, share, moved }, the last two in thousandths. */
const about = ([birth, stay]) => {
  const i = (birth >> 1) * LONG + stay;
  return Object.fromEntries(Object.entries(rules).map(([key, list]) => [key, list[i]]));
};
function fate({ when, period, share }) {
  if (when === LIMIT) return 'restless';
  if (!share) return 'empty';
  if (period === 1) return 'still';
  return when > 300 ? 'slow' : 'beating';
}
const FATES = {
  empty: it`si svuota`,
  still: it`si ferma`,
  beating: it`si ripete`,
  slow: it`si calma dopo molto`,
  restless: it`resta agitata`,
};
/** The column and the row of a rule on the map. */
const spot = ([birth, stay]) =>
  layout.upright ? [reversed(birth), reversed(stay)] : [reversed(stay), reversed(birth)];
const middle = ([a, b]) => [(a + 0.5 + 0.5 * (b & 1)) * layout.cell, (b * ROW + 0.58) * layout.cell];
function hexagon(pen, [x, y], size) {
  for (const i of [0, 1, 2, 3, 4, 5]) {
    const angle = (Math.PI * (2 * i + 1)) / 6;
    pen[i ? 'lineTo' : 'moveTo'](x + size * Math.cos(angle), y + size * Math.sin(angle));
  }
  pen.closePath();
}
function draw() {
  if (!rules) return;
  const width = map.parentElement.clientWidth;
  const upright = width < NARROW;
  const [across, down] = upright ? [SHORT, LONG] : [LONG, SHORT];
  layout = { upright, across, down, cell: width / (across + 0.5) };
  sharpen(width, (down * ROW + 0.32) * layout.cell, map);
  map.classList.toggle('upright', upright);
  const pen = map.getContext('2d');
  const colour = colours(map);
  const all = Object.keys(FATES).map(key => [key, new Path2D(), new Path2D()]);
  for (let birth = 0; birth < LONG; birth += 2)
    for (let stay = 0; stay < LONG; stay++) {
      const { moved, when } = about([birth, stay]);
      const [, dark, light] = all.find(([key]) => key === fate(about([birth, stay])));
      hexagon(when === LIMIT && moved < 300 ? dark : light, middle(spot([birth, stay])), layout.cell * 0.56);
    }
  for (const [key, dark, light] of all) {
    pen.fillStyle = colour('--' + key);
    pen.fill(light);
    pen.globalAlpha = 0.6;
    pen.fill(dark);
    pen.globalAlpha = 1;
  }
  for (const [size, wide, tone] of [
    [1.5, 5, '--around'],
    [1.5, 2, '--chosen'],
  ]) {
    pen.beginPath();
    hexagon(pen, middle(spot(chosen)), layout.cell * size);
    [pen.lineWidth, pen.strokeStyle] = [wide, colour(tone)];
    pen.stroke();
  }
}
function boardOf(rule, side, grown = 0) {
  const board = new Board('hexagon', side, Math.ceil(side / ROW / 2) * 2, ruleOf(rule));
  board.sow(0.4, generator(3));
  for (let i = 0; i < grown; i++) board.step();
  return board;
}
function choose(rule) {
  chosen = rule;
  draw();
  const { when, share } = about(rule);
  const words = ruleOf(rule);
  name.textContent = told(words);
  const row = (label, value) => [el('dt', {}, label), el('dd', {}, value)];
  facts.replaceChildren(
    ...row(it`Esito`, FATES[fate(about(rule))]),
    ...row(
      it`Si calma dopo`,
      when === LIMIT ? it`oltre ${whole(LIMIT)} generazioni` : it`${whole(when)} generazioni`,
    ),
    ...row(it`Posti occupati`, percent(share / 1000, 1)),
  );
  bring.setAttribute('href', island + addressOf('hexagon', words));
  alive.show(sample, boardOf(rule, 52));
}
/** The rule at a column and a row, if there is one. */
function ruleAt(a, b) {
  const [birth, stay] = (layout.upright ? [a, b] : [b, a]).map(reversed);
  const inside = a >= 0 && b >= 0 && a < layout.across && b < layout.down;
  return inside && !(birth & 1) ? [birth, stay] : null;
}
map.addEventListener('click', ({ offsetX, offsetY }) => {
  const b = Math.round((offsetY / layout.cell - 0.58) / ROW);
  const rule = ruleAt(Math.round(offsetX / layout.cell - 0.5 - 0.5 * (b & 1)), b);
  if (rule) choose(rule);
});
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
map.addEventListener('keydown', event => {
  const by = ARROWS[event.key];
  if (!by) return;
  event.preventDefault();
  const [a, b] = spot(chosen);
  const rule = ruleAt(a + by[0], b + by[1]);
  if (rule) choose(rule);
});
const cards = PLACES.map(([birth, stay, title]) => {
  const canvas = el('canvas');
  const card = button('', () => {
    choose([birth, stay]);
    name.scrollIntoView({ block: 'nearest' });
  });
  card.append(canvas, el('span', {}, title));
  alive.show(canvas, boardOf([birth, stay], 40, 160));
  return el('li', {}, card);
});
lay(
  'atlas',
  el(
    'div',
    { class: 'atlas' },
    el(
      'div',
      {},
      map,
      el(
        'ul',
        { class: 'key' },
        Object.entries(FATES).map(([key, text]) => el('li', {}, el('i', { class: key }), text)),
      ),
    ),
    el('div', { class: 'chosen' }, sample, name, el('div', { role: 'status' }, facts), bring),
  ),
  el('section', {}, el('h2', {}, it`Sei luoghi da visitare`), el('ul', { class: 'cards' }, cards)),
);
const again = () => {
  draw();
  alive.again();
};
attend({ dress: again, room: () => map.parentElement.clientWidth, renew: again });
rules = await (await fetch(new URL('rules.json', import.meta.url))).json();
choose(FIRST);
document.documentElement.dataset.ready = 'true';
