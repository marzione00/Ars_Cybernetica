// Ludus Vitae: the game of life on the pavement of Themis. Here the parts are put together: the view in relief or the flat
// one, the time of the board, the hand of the reader, the rule, who lives there, the challenges.
import { $, button, el, still, tabs } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { recall, remember } from '../common/memory.mjs';
import { percent, whole } from '../common/numbers.mjs';
import { slider } from '../machine/controls.mjs';
import { attend, fill, film, lay, menu } from '../play/page.mjs';
import { handle } from '../relief/camera.mjs';
import { FORMS, centred, covered, shape, straight } from '../system/forms.mjs';
import { LATTICES } from '../system/life.mjs';
import { generator } from '../system/random.mjs';
import { fromAddress, toAddress } from './address.mjs';
import { groupAt } from './census.mjs';
import { Course } from './course.mjs';
import { Hand } from './hand.mjs';
import { People } from './people.mjs';
import { Relief } from './relief.mjs';
import { Switches, told, usual } from './rule.mjs';
import { Tiles } from './tiles.mjs';
import { Timeline } from './timeline.mjs';
import { Trail } from './trail.mjs';

const PASSAGE = 170; // milliseconds in which a column rises
const BLOW = 0.02;
const FOLLOWED = 2e5; // places: on a wider board what is about to change is not marked
const DRAWN = 'disegno';

const state = {
  ...{ lattice: 'hexagon', size: 'small', share: 0.4, speed: 7, seed: 4 },
  ...{ playing: false, last: 0, cursor: null, drawing: false, foresee: false, ghost: [] },
};
const course = new Course();
const people = new People();
const scene = $('life');
let view = null;

// ---- What is written
const ruleText = el('p', { class: 'rule-text' });
const count = el('p', { class: 'numbers' });
const said = el('p', { class: 'said', role: 'status' });
const play = button(it`Avvia`, () => (state.playing ? pause() : start()), { class: 'primary' });

function write() {
  const { board, t, living } = course;
  ruleText.textContent = told(board.rule);
  count.textContent = it`generazione ${whole(t)} · sassi ${whole(living)} · posti ${whole(board.room)}`;
  timeline.show(course, usual(board) && !trail.task);
  if (!state.playing) people.show(course);
}
function tellReturn() {
  if (course.cycle === null) return;
  if (!course.living) {
    pause();
    said.textContent = it`Dopo ${whole(course.t)} generazioni il selciato è vuoto.`;
  } else if (course.cycle === 1)
    said.textContent = it`Dalla generazione ${whole(course.settled)} nulla cambia più.`;
  else
    said.textContent = it`Dalla generazione ${whole(course.settled)} la figura si ripete ogni ${whole(course.cycle)}.`;
}

// ---- The course
/** The places to be marked: those of a challenge, those about to change, those under the figure in the hand. */
function marks() {
  const { foresee, playing, ghost } = state;
  const coming = foresee && !playing && course.board.cells.length <= FOLLOWED ? course.coming : [];
  return [...(trail.task ? trail.lit : []), ...coming, ...ghost];
}
function refresh() {
  view.take(false, marks());
  animate();
}
function step() {
  const before = course.cycle;
  course.step();
  state.last = performance.now();
  view.take(true, marks());
  if (trail.judge(course)) {
    pause();
    choose('tab-trail');
    scene.classList.remove('closed');
  }
  if (course.cycle !== before) tellReturn();
}
const animate = film(now => {
  const lasts = 1000 / state.speed;
  if (state.playing && now - state.last >= lasts) {
    step();
    write();
  }
  const passage = Math.min(PASSAGE, lasts * 0.8);
  const progress = still() ? 1 : Math.min(1, Math.max(0, (performance.now() - state.last) / passage));
  const moves = view.draw(progress, still() ? 0 : now / 1000);
  return moves || state.playing || progress < 1 || (view.alive && !still());
});
function start() {
  if (!course.living) sow();
  state.playing = true;
  play.textContent = it`Ferma`;
  animate();
}
function pause() {
  if (!state.playing) return;
  state.playing = false;
  play.textContent = it`Avvia`;
  write();
}
function once() {
  pause();
  step();
  write();
  animate();
}
/** Something else than the rule has changed the board. */
function touched(text = '') {
  course.touched();
  said.textContent = text;
  refresh();
  write();
}
function begin(text = '') {
  course.begin(course.board);
  said.textContent = text;
  refresh();
  write();
}
/** The board is no longer that of a challenge. */
function free() {
  if (trail.task) trail.list();
  hand.fixed = false;
}
function sow() {
  free();
  state.seed += 1;
  course.board.sow(state.share, generator(state.seed));
  begin(it`Posti riempiti a caso, ${percent(state.share, 0)}.`);
}
function clear() {
  pause();
  free();
  course.board.clear();
  begin(it`Il selciato è vuoto. Si tocchi un posto per posarvi un sasso.`);
}
function strike() {
  state.seed += 1;
  course.board.strike(BLOW, generator(state.seed));
  touched(it`Due posti su cento sono stati invertiti.`);
}
const timeline = new Timeline(at => {
  pause();
  course.back(at);
  refresh();
  write();
});

// ---- The board and its rule
/** A new board; the challenges are always on the smallest. */
function build(rule = LATTICES[state.lattice].rule, size = state.size) {
  const board = view.board(state.lattice, size, rule);
  state.ghost = [];
  course.begin(board);
  switches.show(board);
}
function renew() {
  free();
  build();
  hand.suit(state.lattice);
  sow();
}
const switches = new Switches(rule => {
  setRule(rule);
  touched(it`La regola è cambiata.`);
});
function setRule(rule) {
  course.board.follow(rule);
  switches.show(course.board);
}

// ---- The hand of the reader
const hand = new Hand(({ name, points }) => {
  state.ghost = [];
  // On a narrow screen the pavement comes back into view, with only the tools of the figure.
  scene.classList.toggle('holding', Boolean(points));
  if (points) scene.classList.add('closed');
  if (name && !trail.task) lonely(name);
  if (view && course.board) refresh();
});
/** A form that needs a rule of its own brings it along. */
function lonely(name) {
  const { rule } = FORMS[state.lattice][name] ?? {};
  if (!rule) return;
  setRule(rule);
  touched(it`Questa figura ha bisogno della propria regola, che è stata impostata.`);
}
function put(place) {
  const { board } = course;
  if (trail.task) {
    if (course.t || !(hand.points ? trail.figure(board, hand.points, place) : trail.stone(board, place)))
      return void (said.textContent = it`Qui la sfida non lo permette.`);
  } else if (hand.points) for (const one of covered(board, hand.points, place)) board.set(one, true);
  else board.set(place, !board.cells[place]);
  state.ghost = [];
  return touched();
}
function pickUp(place) {
  const { board } = course;
  const group = groupAt(board, place);
  if (group.length) hand.take(centred(group.map(point => straight(board.lattice, point))));
}
function press(place) {
  if (place === null) return;
  if (hand.picking) pickUp(place);
  else put(place);
}
/** A line of stones drawn with one movement: where the reader has asked for it, and with the mouse on the flat view. */
function stroke(event, first) {
  const free = !trail.task && !hand.points && !hand.picking;
  if (first && !(free && (state.drawing || (!view.alive && event.pointerType === 'mouse')))) return false;
  const { board } = course;
  const place = view.under(event);
  if (place === null) return true;
  if (first) state.stroke = !board.cells[place];
  if (Boolean(board.cells[place]) !== state.stroke) {
    board.set(place, state.stroke);
    touched();
  }
  return true;
}
function hover(event) {
  if (event.pointerType !== 'mouse' || !hand.points || course.board.cells.length > FOLLOWED) return;
  const place = view.under(event);
  state.ghost = place === null ? [] : covered(course.board, hand.points, place);
  refresh();
}
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
function key(event) {
  const { board } = course;
  const at = state.cursor ?? view.middle;
  if (ARROWS[event.key]) {
    const [dx, dy] = ARROWS[event.key];
    if (event.shiftKey) view.camera.turn(-dx * 0.12, dy * 0.08);
    else {
      const next = board.at((at % board.wide) + dx, Math.floor(at / board.wide) + dy);
      state.cursor = view.cursor = board.holds(next) ? next : at;
    }
    animate();
  } else if (event.key === ' ') {
    state.cursor = view.cursor = at;
    press(at);
  } else return;
  event.preventDefault();
}

// ---- The view
/** The canvas and its hands; in relief where the browser can, or where the reader asks for it. */
function look(wanted, forced = false) {
  const canvas = el('canvas', {
    class: 'board',
    tabindex: '0',
    role: 'application',
    'aria-label': it`Il selciato. Le frecce spostano il segno, la barra spaziatrice posa un sasso o la figura in mano, le frecce con Maiuscole girano la vista`,
  });
  scene.querySelector('.board')?.remove();
  scene.prepend(canvas);
  try {
    view = wanted === 'flat' ? new Tiles(canvas) : new Relief(canvas, forced);
  } catch {
    return look('flat');
  }
  handle(canvas, view.camera, { tap: event => press(view.under(event)), stroke, hover, changed: animate });
  canvas.addEventListener('keydown', key);
  canvas.addEventListener('blur', () => {
    state.cursor = view.cursor = null;
    animate();
  });
  scene.classList.toggle('flat', !view.alive);
  return view.alive ? 'relief' : 'flat';
}
/** The reader prefers one of the two views. */
function prefer(kind) {
  remember(DRAWN, kind);
  drawing.querySelector('select').value = look(kind, true);
  renew();
}
const near = button(it`Da vicino`, () => approach(!view.near));
function approach(close, at = null) {
  view.approach?.(close, !still(), at);
  near.textContent = close ? it`Isola intera` : it`Da vicino`;
  animate();
}
const zoom = (label, sign, by) =>
  button(
    sign,
    () => {
      view.camera.approach(by);
      animate();
    },
    { 'aria-label': label, class: 'zoom' },
  );

// ---- The challenges
const trail = new Trail({
  open(task) {
    pause();
    state.lattice = task.lattice;
    places.querySelector('select').value = task.lattice;
    hand.fixed = Boolean(task.hand);
    build(undefined, 'small');
    hand.suit(task.lattice);
    trail.furnish(course.board, view.heart);
    if (task.hand) hand.take(shape(task.lattice, task.hand));
    begin(trail.text);
    approach(true, view.heart);
    if (task.hand) choose('tab-forms');
    scene.classList.toggle('closed', Boolean(task.hand));
  },
  leave() {
    hand.fixed = false;
    renew();
    approach(false);
  },
});

// ---- Sharing
async function share() {
  const address = toAddress(course.board);
  if (!address)
    return void (said.textContent = it`Un indirizzo può contenere una figura, e qui ce n’è troppa o nessuna.`);
  history.replaceState(null, '', address);
  try {
    await navigator.clipboard.writeText(location.href);
    said.textContent = it`L’indirizzo della figura è stato copiato.`;
  } catch {
    said.textContent = it`La figura è scritta nell’indirizzo della pagina, che si può copiare.`;
  }
  return undefined;
}
/** The figure that has arrived with the address of the page. */
function arrived() {
  const found = fromAddress(location.hash);
  if (!found) return false;
  state.lattice = found.lattice;
  places.querySelector('select').value = found.lattice;
  build(found.rule);
  hand.suit(found.lattice);
  if (!found.points.length) {
    sow();
    return true;
  }
  for (const place of covered(course.board, found.points, view.heart)) course.board.set(place, true);
  begin(it`Una figura arrivata con l’indirizzo della pagina.`);
  approach(true, view.heart);
  return true;
}

// ---- The page
/** A menu for a part of the state on which the whole board depends. */
const choice = (label, name, options) =>
  menu(
    label,
    options,
    value => {
      state[name] = value;
      renew();
    },
    state[name],
  );
const places = choice(it`Posti`, 'lattice', [
  ['hexagon', it`esagoni`],
  ['square', it`quadrati`],
]);
const sizes = choice(it`Isola`, 'size', [
  ['small', it`piccola`],
  ['medium', it`media`],
  ['large', it`grande`],
]);
const drawing = menu(
  it`Disegno`,
  [
    ['relief', it`in rilievo`],
    ['flat', it`piano`],
  ],
  prefer,
  'relief',
);
const flag = (label, name, changed) => {
  const one = button(
    label,
    () => {
      state[name] = !state[name];
      one.setAttribute('aria-pressed', String(state[name]));
      changed();
    },
    { 'aria-pressed': 'false' },
  );
  return one;
};
const PANELS = [
  ['forms', it`Figure`, () => [hand.node]],
  [
    'pavement',
    it`Selciato`,
    () => [
      el('div', { class: 'choices' }, places, sizes, drawing),
      slider({
        label: it`Generazioni al secondo`,
        ...{ min: 1, max: 30, step: 1, value: state.speed, show: whole },
        change: value => (state.speed = value),
      }),
      slider({
        label: it`Quota da riempire a caso`,
        ...{ min: 0.05, max: 0.95, step: 0.05, value: state.share, show: value => percent(value, 0) },
        change: value => (state.share = value),
      }),
      switches.node,
      button(it`Riporta la regola del capitolo`, () => {
        setRule(LATTICES[state.lattice].rule);
        touched(it`La regola è di nuovo quella del capitolo.`);
      }),
    ],
  ],
  ['people', it`Abitanti`, () => [people.node]],
  ['trail', it`Sfide`, () => [trail.node]],
];
const tablist = el(
  'div',
  { class: 'tabs', role: 'tablist', 'aria-label': it`Strumenti` },
  PANELS.map(([id, name]) =>
    el('button', { type: 'button', role: 'tab', id: 'tab-' + id, 'aria-controls': 'panel-' + id }, name),
  ),
);
const panels = PANELS.map(([id, , inside]) =>
  el(
    'div',
    { role: 'tabpanel', id: 'panel-' + id, 'aria-labelledby': 'tab-' + id, tabindex: '0', hidden: true },
    inside(),
  ),
);
/** On a narrow screen a panel covers the island: touching its name again closes it. */
let shown = null;
const choose = tabs(tablist, id => {
  const closed = shown === id && !scene.classList.contains('closed');
  scene.classList.toggle('closed', closed);
  shown = id;
  for (const panel of panels) panel.hidden = panel.id !== id.replace('tab', 'panel');
});
scene.querySelector('.titles').append(ruleText, count);
lay(
  'life-parts',
  el(
    'div',
    { class: 'views', role: 'group', 'aria-label': it`Vista` },
    near,
    zoom(it`Avvicina`, '+', 0.8),
    zoom(it`Allontana`, '−', 1.25),
  ),
  el('div', { class: 'drawer' }, tablist, panels),
  el(
    'div',
    { class: 'dock' },
    said,
    el(
      'div',
      { class: 'keys', role: 'group', 'aria-label': it`Comandi` },
      play,
      button(it`Un passo`, once),
      button(it`Riempi a caso`, sow),
      button(it`Colpisci`, strike),
      button(it`Svuota`, clear),
      flag(it`Disegna`, 'drawing', () => scene.classList.toggle('drawing', state.drawing)),
      flag(it`Anteprima`, 'foresee', refresh),
      button(it`Condividi`, share),
    ),
    timeline.node,
  ),
);
fill(scene);
const wanted = recall(DRAWN);
drawing.querySelector('select').value = look(wanted === 'flat' ? 'flat' : 'relief', wanted === 'relief');
choose('tab-forms');
scene.classList.add('closed');
if (!arrived()) renew();
attend({
  dress: () => {
    view.dress();
    animate();
  },
  room: () => (view.alive ? 0 : scene.clientWidth),
  renew,
});
addEventListener('resize', animate);
document.documentElement.dataset.ready = 'true';
