// The page of the duel: the pavement with stones of two colours, the hand of whoever has the turn, the rival, the course of
// the two populations.
import { $, button, el, still, svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { recall, remember } from '../common/memory.mjs';
import { whole } from '../common/numbers.mjs';
import { Relief } from '../life/relief.mjs';
import { Tiles } from '../life/tiles.mjs';
import { drawer } from '../play/drawer.mjs';
import { attend, fill, film, inSight, lay, menu } from '../play/page.mjs';
import { drawings, preferred, shownIn, views } from '../play/scene.mjs';
import { handle } from '../relief/camera.mjs';
import { rgb } from '../relief/light.mjs';
import { LATTICES } from '../system/life.mjs';
import { covered } from '../system/forms.mjs';
import { generator } from '../system/random.mjs';
import { SKILLS, choose } from './rivals.mjs';
import * as rules from './rules.mjs';

const TONES = { old: rgb('#f2b648') }; // what is old on the island has here the colour of the second player
const AGES = [0, 8, 256]; // the ages by which the two drawings give each player a colour
const PASSAGE = 220; // milliseconds in which a column rises
const THOUGHT = 650; // milliseconds before the rival moves
const LAPSE = 420; // milliseconds between the last generations
const KEPT = 'duello';
const NAMES = [null, it`Verde`, it`Ambra`];
const SKILL_NAMES = { careless: it`distratto`, keen: it`attento`, farsighted: it`lungimirante` };

const state = {
  rival: 'keen',
  first: 1,
  seed: Date.now() % 1e6,
  pending: [],
  cursor: null,
  last: 0,
  ghost: false,
};
let match = null;
let view = null;
let spots = []; // for each place of the rules, the place of the drawing
let waiting = 0; // the timer of the rival, or of the last generations
let random = null;
const scene = $('duel');

/** Whether the turn belongs to a person at this screen. */
const human = () => !match.over && !rules.closing(match) && (!state.rival || match.player === state.first);
const wins = () => {
  const kept = recall(KEPT);
  return Object.fromEntries(
    Object.keys(SKILLS).map(name => [
      name,
      Number.isInteger(kept?.[name]) && kept[name] > 0 ? kept[name] : 0,
    ]),
  );
};

// ---- What is written
const told = el('p', { class: 'turn', role: 'status' });
const score = el('p', { class: 'numbers' });
const pass = button('', () => move(), { class: 'primary' });
const undo = button(it`Riprendi`, () => {
  state.pending = [];
  refresh();
});
const line = ['first', 'other'].map(name => svg('path', { class: name }));
const chart = svg(
  'svg',
  {
    class: 'course',
    viewBox: '0 0 300 90',
    preserveAspectRatio: 'none',
    role: 'img',
    'aria-label': it`I sassi dei due colori, dopo ogni mossa`,
  },
  line,
);
const kept = el('p', { class: 'about' });

function write() {
  const { stones, move: at, coda, history } = match;
  const [first, second] = [1, 2].map(player => rules.countOf(stones, player));
  score.textContent = it`${NAMES[1]} ${whole(first)} · ${NAMES[2]} ${whole(second)} · turno ${whole(Math.min(rules.TURNS, Math.floor(at / 2) + 1))} di ${whole(rules.TURNS)}`;
  told.textContent = sentence(coda);
  const mine = human();
  for (const one of [pass, undo]) one.disabled = !mine;
  undo.hidden = !state.pending.length;
  pass.textContent = state.pending.length ? it`Posa, e passi una generazione` : it`Passi una generazione`;
  const most = Math.max(10, ...history.flatMap(one => [1, 2].map(player => rules.countOf(one, player))));
  const long = 2 * rules.TURNS + rules.CODA;
  for (const [i, path] of line.entries())
    path.setAttribute(
      'd',
      'M' +
        history
          .map(
            (one, t) =>
              `${((300 * t) / long).toFixed(1)} ${(88 - (84 * rules.countOf(one, i + 1)) / most).toFixed(1)}`,
          )
          .join('L'),
    );
  const known = wins();
  kept.textContent = it`Vittorie contro il calcolo: distratto ${whole(known.careless)}, attento ${whole(known.keen)}, lungimirante ${whole(known.farsighted)}.`;
}
function sentence(coda) {
  if (match.over) {
    const won = rules.winner(match);
    return won ? it`Vince il colore ${NAMES[won]}.` : it`I due colori sono pari.`;
  }
  if (rules.closing(match))
    return it`Nessuno tocca più nulla. Restano ${whole(rules.CODA - coda)} generazioni.`;
  if (!human()) return it`${NAMES[match.player]} sta pensando.`;
  const free = rules.allowed(match) - state.pending.length;
  return free
    ? it`Tocca al colore ${NAMES[match.player]}. Sassi in mano: ${whole(free)}.`
    : it`Tocca al colore ${NAMES[match.player]}. La mano è vuota.`;
}

// ---- The pavement
/** Gives the drawing the colours of the players; ahead: the generation that would follow is marked. */
function show(aged = false) {
  const { shown } = view;
  shown.clear();
  match.stones.forEach((player, i) => {
    if (player) [shown.cells[spots[i]], shown.ages[spots[i]]] = [1, AGES[player]];
  });
  for (const i of state.pending) [shown.cells[spots[i]], shown.ages[spots[i]]] = [1, AGES[match.player]];
  view.take(aged, [...state.pending.map(i => spots[i]), ...(state.ghost && human() ? coming() : [])]);
}
/** The places that the next generation would change, with what has been laid so far. */
function coming() {
  const next = rules.played(match, state.pending).stones;
  return spots.filter((_, i) => Boolean(next[i]) !== Boolean(match.stones[i] || state.pending.includes(i)));
}
function refresh(aged = false) {
  if (aged) state.last = performance.now();
  show(aged);
  write();
  animate();
}
const animate = film(now => {
  const progress = still() ? 1 : Math.min(1, Math.max(0, (performance.now() - state.last) / PASSAGE));
  const moves = view.draw(progress, still() ? 0 : now / 1000);
  return inSight(scene) && (moves || progress < 1 || (!view.flat && !still()));
});

// ---- The match
function begin() {
  clearTimeout(waiting);
  state.seed += 1;
  random = generator(state.seed);
  match = rules.begun(state.seed);
  state.pending = [];
  refresh();
  go();
}
/** Whoever has the turn has decided. */
function move(places = state.pending) {
  if (match.over) return;
  match = rules.played(match, places);
  state.pending = [];
  refresh(true);
  go();
}
/** What happens without the reader: the move of the rival, the last generations. */
function go() {
  clearTimeout(waiting);
  if (match.over) return ended();
  if (rules.closing(match))
    waiting = setTimeout(() => {
      match = rules.left(match);
      refresh(true);
      go();
    }, LAPSE);
  else if (!human()) waiting = setTimeout(() => move(choose(match, state.rival, random)), THOUGHT);
  return undefined;
}
function ended() {
  if (!state.rival || rules.winner(match) !== state.first) return;
  const known = wins();
  remember(KEPT, { ...known, [state.rival]: known[state.rival] + 1 });
  write();
}
function press(place) {
  const i = spots.indexOf(place);
  if (i < 0 || !human()) return;
  const { pending } = state;
  if (pending.includes(i)) state.pending = pending.filter(one => one !== i);
  else if (rules.free(match, i) && pending.length < rules.allowed(match)) state.pending = [...pending, i];
  refresh();
}
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
function key(event) {
  const { shown } = view;
  const at = state.cursor ?? view.heart;
  if (ARROWS[event.key]) {
    const [dx, dy] = ARROWS[event.key];
    const next = shown.at((at % shown.wide) + dx, Math.floor(at / shown.wide) + dy);
    state.cursor = view.cursor = shown.holds(next) ? next : at;
    animate();
  } else if (event.key === ' ') {
    state.cursor = view.cursor = at;
    press(at);
  } else return;
  event.preventDefault();
}

// ---- The view
function look(kind, forced = false) {
  const canvas = el('canvas', {
    class: 'board',
    tabindex: '0',
    role: 'application',
    'aria-label': it`Il selciato del duello. Le frecce spostano il segno, la barra spaziatrice posa un sasso o lo riprende`,
  });
  scene.querySelector('.board')?.remove();
  scene.prepend(canvas);
  try {
    view = kind === 'flat' ? new Tiles(canvas) : new Relief(canvas, forced, TONES);
  } catch {
    look('flat');
    return;
  }
  const none = () => false;
  handle(canvas, view.camera, {
    tap: event => press(view.under(event)),
    stroke: none,
    hover: none,
    changed: animate,
  });
  canvas.addEventListener('keydown', key);
  canvas.addEventListener('blur', () => {
    state.cursor = view.cursor = null;
    animate();
  });
  scene.classList.toggle('flat', Boolean(view.flat));
  shownIn(drawing, view);
  room();
}
/** The clearing on the drawing, and where each place of the rules is on it. */
function room() {
  const board = view.board(rules.LATTICE, 'small', LATTICES[rules.LATTICE].rule, {
    room: rules.ROOM,
    kerb: 'duel',
  });
  spots = covered(board, rules.POINTS, view.heart);
  view.approach?.(true, false, view.heart);
}
const drawing = drawings(kind => {
  look(kind, true);
  refresh();
});

// ---- The page
const against = menu(
  it`Contro`,
  [
    ['', it`un’altra persona`],
    ...Object.entries(SKILL_NAMES).map(([name, label]) => [name, it`il calcolo ${label}`]),
  ],
  value => {
    state.rival = value;
    begin();
  },
  state.rival,
);
const opening = menu(
  it`Comincia`,
  [
    ['1', it`chi legge`],
    ['2', it`l’altro`],
  ],
  value => {
    state.first = Number(value);
    begin();
  },
);
const preview = button(
  it`Anteprima`,
  () => {
    state.ghost = !state.ghost;
    preview.setAttribute('aria-pressed', String(state.ghost));
    refresh();
  },
  { 'aria-pressed': 'false' },
);
const tools = drawer(scene, [
  [
    'match',
    it`Partita`,
    [
      el('div', { class: 'choices' }, against, opening, drawing),
      el('div', { class: 'tools' }, button(it`Nuova partita`, begin)),
      chart,
      kept,
    ],
  ],
  [
    'rules',
    it`Regole`,
    [
      it`A ogni mossa si posano non più di due sassi su posti vuoti, e poi passa una generazione. La regola è quella di Conway, e un sasso nasce del colore che ha la maggioranza fra i tre genitori.`,
      it`Dopo ${rules.TURNS} mosse per parte nessuno tocca più nulla, e passano altre ${rules.CODA} generazioni. Vince chi ha più sassi alla fine, oppure chi resta solo prima.`,
      it`Chi muove per ultimo dispone di un sasso solo, perché conosce già ciò che ha fatto l’altro.`,
    ].map(text => el('p', { class: 'about' }, text)),
  ],
]);
scene.querySelector('.titles').append(told, score);
lay(
  'duel-parts',
  views(
    button(it`Al centro`, () => {
      view.approach?.(true, !still(), view.heart);
      animate();
    }),
    by => {
      view.camera.approach(by);
      animate();
    },
  ),
  tools.node,
  el(
    'div',
    { class: 'dock' },
    el('div', { class: 'keys', role: 'group', 'aria-label': it`Comandi` }, pass, undo, preview),
  ),
);
fill(scene);
tools.open('match');
scene.classList.add('closed');
// The words are there before the drawing, which leaves them their room.
match = rules.begun(state.seed);
write();
const { kind, forced } = preferred();
look(kind, forced);
begin();
attend({
  dress: () => {
    view.dress();
    animate();
  },
  room: () => (view.flat ? scene.clientWidth : 0),
  renew: () => {
    room();
    refresh();
  },
});
for (const event of ['resize', 'scroll']) addEventListener(event, animate, { passive: true });
document.documentElement.dataset.ready = 'true';
