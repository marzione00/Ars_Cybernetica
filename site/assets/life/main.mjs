// The laboratory of the game of life: the board, its commands, the rule, the forms to lay down, who lives there.
import { $, button, el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { percent, whole } from '../common/numbers.mjs';
import { offline } from '../common/offline.mjs';
import { Patch } from '../figures/life/patch.mjs';
import { Sheet } from '../figures/engine/sheet.mjs';
import { slider } from '../machine/controls.mjs';
import { FORMS, placed, put } from '../system/forms.mjs';
import { Board, LATTICES, Past } from '../system/life.mjs';
import { generator } from '../system/random.mjs';
import { census } from './census.mjs';
import { Record } from './record.mjs';
import { Tiles } from './tiles.mjs';
import { GALLERY, NAMES } from './words.mjs';

const REMEMBERED = 256; // states among which the return is looked for
const PASSAGE = 170; // milliseconds in which a column rises
const BLOW = 0.02;
const LEAST = 110; // the width of the picture of a form, in tenths of a place
const WIDTHS = { large: 30, medium: 48, small: 76 }; // columns of the board, on a screen as wide as a phone
const FIRST = { lattice: 'hexagon', size: 'medium', share: 0.4, speed: 8 };

const state = { ...FIRST, board: null, t: 0, playing: false, last: 0, seed: 0, drawing: null };
const past = new Past(REMEMBERED);
const canvas = el('canvas', {
  class: 'pavement',
  tabindex: '0',
  role: 'application',
  'aria-label': it`Il reticolo. Le frecce spostano il segno, la barra spaziatrice posa un sasso o lo toglie`,
});
const frame = el('div', { class: 'pavement-frame' }, canvas);
const tiles = new Tiles(canvas);
const record = new Record();
const numbers = el('p', { class: 'numbers' });
const said = el('p', { class: 'said', role: 'status' });
const people = el('tbody');
const play = button(it`Avvia`, () => (state.playing ? pause() : start()), { class: 'primary' });

// ---- The course
/** What is written beside the board; the census only when it is asked for or the board rests, because it takes time. */
function write(counted = !state.playing) {
  const { board, t } = state;
  const { living } = board;
  numbers.textContent = it`generazione ${whole(t)} · posti occupati ${whole(living)} · ${percent(living / board.cells.length, 1)}`;
  record.show(t);
  if (counted) count();
}
function count() {
  const { board } = state;
  const list = census(board);
  const total = list.reduce((sum, [, many]) => sum + many, 0);
  people.replaceChildren(
    ...list
      .slice(0, 7)
      .map(([name, many]) =>
        el(
          'tr',
          {},
          el('th', { scope: 'row' }, name ? NAMES[board.lattice][name] : it`altre figure`),
          el('td', {}, whole(many)),
          el('td', {}, percent(many / total, 0)),
        ),
      ),
  );
}
function step() {
  const { board } = state;
  board.step();
  state.t += 1;
  state.last = performance.now();
  tiles.take(true);
  record.add(board.living);
  const before = past.cycle;
  past.look(board, state.t);
  if (past.cycle !== before) rested();
}
/** The board has begun to repeat. */
function rested() {
  const { board } = state;
  if (!board.living) {
    pause();
    said.textContent = it`Dopo ${whole(state.t)} generazioni il reticolo è vuoto.`;
  } else if (past.cycle === 1)
    said.textContent = it`Dalla generazione ${whole(past.entered)} nulla cambia più.`;
  else
    said.textContent = it`Dalla generazione ${whole(past.entered)} la figura si ripete ogni ${whole(past.cycle)}.`;
  count();
}
/** One frame: a new generation when its time has come, and the columns that rise and sink meanwhile. */
function turn(now) {
  if (!state.playing && now - state.last > PASSAGE * 1.2) {
    tiles.draw();
    state.waiting = false;
    return;
  }
  const lasts = 1000 / state.speed;
  if (state.playing && now - state.last >= lasts) {
    step();
    write(false);
  }
  const passage = Math.min(PASSAGE, lasts * 0.8);
  tiles.draw(still() ? 1 : Math.min(1, Math.max(0, (performance.now() - state.last) / passage)));
  requestAnimationFrame(turn);
}
function animate() {
  if (state.waiting) return;
  state.waiting = true;
  requestAnimationFrame(turn);
}
function start() {
  if (!state.board.living) sow();
  state.playing = true;
  play.textContent = it`Ferma`;
  animate();
}
function pause() {
  state.playing = false;
  play.textContent = it`Avvia`;
  write();
}
function once() {
  if (state.playing) pause();
  step();
  write();
  animate();
}

// ---- Changes from outside
/** Something else than the rule has changed the board: what was remembered no longer counts. */
function touched(text = '') {
  past.forget();
  past.look(state.board, state.t);
  tiles.take();
  state.last = performance.now();
  said.textContent = text;
  write();
  animate();
}
/** A board begins again from what is on it. */
function begin(text) {
  state.t = 0;
  record.begin(state.board);
  touched(text);
}
function sow() {
  state.seed += 1;
  state.board.sow(state.share, generator(state.seed));
  begin(it`Posti riempiti a caso, ${percent(state.share, 0)}.`);
}
function clear() {
  pause();
  state.board.clear();
  begin(it`Il reticolo è vuoto. Si tocchi un posto per riempirlo.`);
}
function strike() {
  state.seed += 1;
  state.board.strike(BLOW, generator(state.seed));
  touched(it`Due posti su cento sono stati invertiti.`);
}
function lay(name) {
  const { lattice, board } = state;
  const { rule } = FORMS[lattice][name];
  setRule(rule ?? LATTICES[lattice].rule);
  board.clear();
  put(board, name);
  const text = GALLERY[lattice][name];
  begin(text);
  canvas.scrollIntoView({ block: 'nearest' });
  if (!state.playing) start();
}

// ---- The board and its rule
/** Makes a board as large as the frame allows. */
function build() {
  const { lattice, size } = state;
  const width = Math.max(260, frame.clientWidth - 20);
  const wide = Math.round(WIDTHS[size] * Math.max(1, Math.min(1.8, width / 420)));
  const high = Math.round((wide * (width < 560 ? 1.15 : 0.74)) / 2) * 2;
  state.board = new Board(lattice, wide, high);
  state.width = width;
  tiles.cursor = null;
  tiles.fit(state.board, width);
}
const toggles = el('div', { class: 'rule' });
/** The switches of the rule: beside how many neighbours a place is born, and beside how many it stays. */
function showRule() {
  const { board, lattice } = state;
  const many = LATTICES[lattice].near(0).length;
  const row = (name, label, from) =>
    el(
      'div',
      { role: 'group', 'aria-label': label },
      el('span', {}, label),
      Array.from({ length: many + 1 - from }, (_, i) => {
        const k = i + from;
        const on = board.rule[name].includes(k);
        return button(whole(k), () => change(name, k), { 'aria-pressed': String(on), class: 'count' });
      }),
    );
  toggles.replaceChildren(row('birth', it`Nasce accanto a`, 1), row('stay', it`Resta accanto a`, 0));
}
function setRule(rule) {
  state.board.follow(rule);
  showRule();
}
function change(name, k) {
  const { rule } = state.board;
  const list = rule[name].includes(k) ? rule[name].filter(one => one !== k) : [...rule[name], k].sort();
  const place = [...toggles.querySelectorAll('button')].indexOf(document.activeElement);
  setRule({ ...rule, [name]: list });
  toggles.querySelectorAll('button')[place]?.focus();
  touched(it`La regola è cambiata.`);
}

// ---- The hand of the reader
function mark(place, alive) {
  if (place === null || Boolean(state.board.cells[place]) === alive) return;
  state.board.set(place, alive);
  touched();
}
const pointed = ({ clientX, clientY }) => {
  const box = canvas.getBoundingClientRect();
  const scale = state.width / box.width;
  return tiles.under((clientX - box.left) * scale, (clientY - box.top) * scale);
};
canvas.addEventListener('pointerdown', event => {
  if (event.button) return;
  const place = pointed(event);
  if (place === null) return;
  // A finger that slides scrolls the page, unless the reader has asked to draw with it.
  if (event.pointerType !== 'touch' || state.drawing) {
    canvas.setPointerCapture(event.pointerId);
    state.stroke = !state.board.cells[place];
    mark(place, state.stroke);
  } else state.tapped = place;
});
canvas.addEventListener('pointermove', event => {
  if (state.stroke !== undefined) mark(pointed(event), state.stroke);
});
canvas.addEventListener('pointerup', event => {
  if (state.tapped !== undefined && pointed(event) === state.tapped)
    mark(state.tapped, !state.board.cells[state.tapped]);
  state.stroke = state.tapped = undefined;
});
canvas.addEventListener('pointercancel', () => {
  state.stroke = state.tapped = undefined;
});
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
canvas.addEventListener('keydown', event => {
  const { board } = state;
  const at = tiles.cursor ?? board.at(board.wide >> 1, board.high >> 1);
  if (ARROWS[event.key]) {
    const [dx, dy] = ARROWS[event.key];
    tiles.cursor = board.at((at % board.wide) + dx, Math.floor(at / board.wide) + dy);
    state.last = performance.now();
    animate();
  } else if (event.key === ' ') {
    tiles.cursor = at;
    mark(at, !board.cells[at]);
  } else return;
  event.preventDefault();
});
canvas.addEventListener('blur', () => {
  tiles.cursor = null;
  animate();
});

// ---- The page
/** A menu: options as [value, text]. */
function menu(label, name, options, changed) {
  const field = el(
    'select',
    {},
    options.map(([value, text]) => el('option', { value, selected: state[name] === value }, text)),
  );
  field.addEventListener('change', () => {
    state[name] = field.value;
    changed();
  });
  return el('label', { class: 'menu' }, el('span', {}, label), field);
}
/** The picture of a form, drawn as in the figures of the chapter. */
function picture(lattice, name) {
  const points = placed(lattice, name);
  const [xs, ys] = [0, 1].map(k => points.map(point => point[k]));
  const [left, top] = [Math.min(...xs), Math.floor(Math.min(...ys) / 2) * 2];
  const [wide, high] = [Math.max(...xs) - left + 1, Math.max(...ys) - top + 1];
  const scene = new Sheet('');
  const patch = new Patch(scene, { lattice, wide, high, size: 10 });
  patch.fill(
    points.map(([x, y]) => [x - left, y - top]),
    'blue',
  );
  const drawing = scene.frame();
  const [width, height] = patch.measures;
  const [w, h] = [Math.max(LEAST, width + 8), Math.max(LEAST / 2, height + 8)]; // a small form is not enlarged too much
  drawing.setAttribute('viewBox', `${(width - w) / 2} ${(height - h) / 2} ${w} ${h}`);
  for (const name of ['role', 'aria-label', 'tabindex']) drawing.removeAttribute(name);
  drawing.setAttribute('aria-hidden', 'true');
  return drawing;
}
const cards = el('ul', { class: 'forms' });
function gallery() {
  const { lattice } = state;
  cards.replaceChildren(
    ...Object.entries(GALLERY[lattice]).map(([name, about]) =>
      el(
        'li',
        {},
        el(
          'button',
          { type: 'button', onclick: () => lay(name) },
          el('span', { class: 'picture' }, picture(lattice, name)),
          el('strong', {}, NAMES[lattice][name]),
          el('span', { class: 'about' }, about),
        ),
      ),
    ),
  );
}
function renew() {
  build();
  showRule();
  gallery();
  sow();
}
const drawn = button(
  it`Disegna con il dito`,
  () => {
    state.drawing = !state.drawing;
    drawn.setAttribute('aria-pressed', String(state.drawing));
    canvas.classList.toggle('drawing', state.drawing);
  },
  { 'aria-pressed': 'false', class: 'finger' },
);
header();
offline();
$('life').replaceChildren(
  el(
    'div',
    { class: 'tools' },
    menu(
      it`Posti`,
      'lattice',
      [
        ['hexagon', it`esagoni`],
        ['square', it`quadrati`],
      ],
      renew,
    ),
    menu(
      it`Grandezza`,
      'size',
      [
        ['large', it`grandi`],
        ['medium', it`medi`],
        ['small', it`piccoli`],
      ],
      renew,
    ),
  ),
  el(
    'div',
    { class: 'table-of-life' },
    el(
      'div',
      { class: 'left-side' },
      frame,
      el(
        'div',
        { class: 'tools', role: 'group', 'aria-label': it`Comandi` },
        play,
        button(it`Un passo`, once),
        button(it`Riempi a caso`, sow),
        button(it`Colpisci`, strike),
        button(it`Svuota`, clear),
        drawn,
      ),
      numbers,
      said,
      el(
        'div',
        { class: 'told' },
        record.node,
        el(
          'table',
          {},
          el('caption', {}, it`Chi abita il reticolo`),
          el(
            'thead',
            {},
            el(
              'tr',
              {},
              [it`figura`, it`quante`, it`quota`].map(text => el('th', { scope: 'col' }, text)),
            ),
          ),
          people,
        ),
      ),
    ),
    el(
      'div',
      { class: 'side' },
      slider({
        label: it`Generazioni al secondo`,
        min: 1,
        max: 30,
        step: 1,
        value: state.speed,
        show: whole,
        change: value => (state.speed = value),
      }),
      slider({
        label: it`Quota da riempire a caso`,
        min: 0.05,
        max: 0.95,
        step: 0.05,
        value: state.share,
        show: value => percent(value, 0),
        change: value => (state.share = value),
      }),
      el('h2', {}, it`La regola`),
      toggles,
      button(it`Riporta la regola del capitolo`, () => {
        setRule(LATTICES[state.lattice].rule);
        touched(it`La regola è di nuovo quella del capitolo.`);
      }),
    ),
  ),
  el('section', {}, el('h2', {}, it`Figure da posare`), cards),
);
renew();
new MutationObserver(() => {
  tiles.dress();
  animate();
}).observe(document.documentElement, { attributeFilter: ['data-theme'] });
addEventListener('resize', () => {
  if (Math.abs(frame.clientWidth - 20 - state.width) > 60) renew();
});
document.documentElement.dataset.ready = 'true';
