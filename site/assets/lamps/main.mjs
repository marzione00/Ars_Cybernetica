// The laboratory of the lamps of Kauffman: the wood, its commands, the rule of a lamp, the logbook, the patterns into which
// the network settles, the map of its states.
import { $, button, el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { header } from '../common/header.mjs';
import { number, percent, whole } from '../common/numbers.mjs';
import { offline } from '../common/offline.mjs';
import { slider } from '../machine/controls.mjs';
import { next } from '../system/lamps.mjs';
import { generator } from '../system/random.mjs';
import { Basins } from './basins.mjs';
import { crowdOf } from './crowd.mjs';
import { Logbook } from './logbook.mjs';
import { WHOLE, asState, evening, follow, map, nameOf, patterns, resting, weave } from './net.mjs';
import { ruleOf } from './rule.mjs';
import { Wood } from './wood.mjs';

const EVENINGS = 100; // for a network whose states are too many to be followed one by one
const LISTED = 8; // patterns in the table
const COLOURS = ['basin-1', 'basin-2', 'basin-3', 'basin-4', 'basin-5', 'basin-6'];
const state = {
  n: 10,
  K: 2,
  lit: 0.5,
  kind: 'random',
  speed: 2,
  seed: 361,
  turn: 0,
  playing: false,
  last: 0,
};

const canvas = (name, label, options) => el('canvas', { class: name, 'aria-label': label, ...options });
const wood = new Wood(
  canvas('wood', it`Il bosco. Le frecce scelgono una lampada, la barra spaziatrice la accende o la spegne`, {
    tabindex: '0',
    role: 'application',
  }),
);
const book = new Logbook(
  canvas('logbook', it`Il registro: una riga per ogni rintocco, una colonna per ogni lampada`, {
    role: 'img',
  }),
);
const basins = new Basins(
  canvas(
    'map-of-states',
    it`La mappa degli stati della rete, divisi secondo la figura alla quale conducono`,
    {
      role: 'img',
    },
  ),
);
const frame = el('div', { class: 'wood-frame' }, wood.canvas);
const numbers = el('p', { class: 'numbers' });
const said = el('p', { class: 'said', role: 'status' });
const rule = el('div', { class: 'rule-of-lamp' });
const rows = el('tbody');
const about = el('p', { class: 'about-patterns' });
const mapped = el('section', { class: 'mapped' });
const play = button(it`Suona la campana`, () => (state.playing ? pause() : start()), { class: 'primary' });

// ---- What is written
const apart = () => (state.twin ? state.now.reduce((sum, v, i) => sum + Number(v !== state.twin[i]), 0) : 0);
function write() {
  const { now, n, t } = state;
  const lit = now.reduce((a, b) => a + b, 0);
  const wrong = state.twin ? it` · lampade alterate ${whole(apart())}` : '';
  numbers.textContent = it`rintocco ${whole(t)} · accese ${whole(lit)} su ${whole(n)}${wrong}`;
  const words = sentence();
  if (said.textContent !== words) said.textContent = words;
  rule.replaceChildren(...ruleOf(state.net, wood.chosen, now, turnOver));
  if (basins.states && n <= WHOLE) basins.show(now.reduce((sum, bit) => 2 * sum + bit, 0));
}
/** What happens to the network, and to the error if there is one. */
function sentence() {
  const { course, begun, t, calm, n } = state;
  const { states, entered } = course;
  if (state.twin) return fate();
  if (entered === null)
    return it`In ${whole(states.length - 1)} rintocchi nessuno stato è ritornato. La rete non trova una figura.`;
  if (t - begun < entered) return it`La rete cerca la propria figura.`;
  const long = states.length - entered;
  const rest = calm.reduce((a, b) => a + b, 0);
  return long === 1
    ? it`Nessuna lampada cambia più.`
    : it`La figura si ripete ogni ${whole(long)} rintocchi. Le lampade ferme sono ${whole(rest)} su ${whole(n)}.`;
}
function fate() {
  const { course, other, t, begun } = state;
  if (!apart()) return it`L’errore si è spento. Le due storie sono di nuovo la stessa.`;
  if (
    course.entered === null ||
    other.entered === null ||
    t - begun < Math.max(course.entered, other.entered)
  )
    return it`L’errore si propaga. In rosso le lampade che sarebbero in un altro stato.`;
  return nameOf(course.states.slice(course.entered)) === nameOf(other.states.slice(other.entered))
    ? it`La rete è tornata alla stessa figura, in anticipo o in ritardo sulla storia che avrebbe avuto.`
    : it`La rete è passata a un’altra figura, e non ritorna alla precedente.`;
}

// ---- The course
/** The network is followed from its present state, to know where it leads. */
function foresee() {
  state.begun = state.t;
  state.course = follow(state.net, state.now);
  state.calm = resting(state.course);
}
function step() {
  const { net } = state;
  state.before = state.now;
  state.now = next(state.now, net);
  if (state.twin) state.twin = next(state.twin, net);
  state.t += 1;
  state.last = performance.now();
  book.add(state.now, state.twin);
  write();
}
const passage = () => Math.min(500, 800 / state.speed);
function turn(clock) {
  const lasts = 1000 / state.speed;
  if (state.playing && clock - state.last >= lasts) step();
  const share = still() ? 1 : Math.min(1, Math.max(0, (performance.now() - state.last) / passage()));
  wood.draw(state, share);
  if (state.playing || share < 1) requestAnimationFrame(turn);
  else state.waiting = false;
}
function animate() {
  if (state.waiting) return;
  state.waiting = true;
  requestAnimationFrame(turn);
}
function start() {
  state.playing = true;
  play.textContent = it`Ferma la campana`;
  animate();
}
function pause() {
  state.playing = false;
  play.textContent = it`Suona la campana`;
}
/** A lamp is touched: from here on the wood is compared with what it would have been. */
function flip(lamp) {
  if (!state.twin || !apart()) {
    state.twin = state.now;
    state.other = follow(state.net, state.twin);
  }
  state.before = state.now;
  state.now = state.now.map((v, i) => (i === lamp ? 1 - v : v));
  wood.chosen = lamp;
  state.last = performance.now();
  foresee();
  write();
  animate();
}
/** The wood in another state, without an error. */
function set(now) {
  Object.assign(state, { before: state.now?.length === now.length ? state.now : now, now, twin: null, t: 0 });
  state.last = performance.now();
  foresee();
  arrange();
  write();
  animate();
}
function dusk() {
  state.turn += 1;
  set(evening(state.n, generator(state.seed * 1000 + state.turn)));
}

// ---- The network
/** The logbook begins again: the lamps at rest on the left, the others on the right. */
function arrange() {
  const calm = state.calm ?? new Uint8Array(state.n);
  const order = Array.from({ length: state.n }, (_, i) => i).sort((a, b) => calm[b] - calm[a]);
  book.begin(order, Math.max(200, book.canvas.parentElement.clientWidth));
  book.add(state.now, null);
}
function study() {
  const { net, n } = state;
  const small = n <= WHOLE;
  mapped.hidden = !small;
  let list;
  if (small) {
    const states = map(net);
    list = states.basins.map(({ cycle, size }) => ({
      state: asState(cycle[0], n),
      long: cycle.length,
      share: size / 2 ** n,
    }));
    basins.fit(states, Math.max(240, basins.canvas.parentElement.clientWidth));
    about.textContent = it`I ${whole(2 ** n)} stati della rete sono stati seguiti tutti. Le figure sono ${whole(list.length)}.`;
  } else {
    const { found, lost } = patterns(net, EVENINGS, generator(state.seed));
    list = found.map(({ state: first, long, times }) => ({ state: first, long, share: times / EVENINGS }));
    about.textContent =
      lost === EVENINGS
        ? it`Cento sere cominciate a caso, e in nessuna la rete ha trovato una figura entro quattrocento rintocchi.`
        : it`In cento sere cominciate a caso si sono incontrate ${whole(list.length)} figure diverse. Altre, più rare, possono essere sfuggite.`;
  }
  rows.replaceChildren(
    ...list.slice(0, LISTED).map(({ state: first, long, share }, i) =>
      el(
        'tr',
        {},
        el(
          'th',
          { scope: 'row' },
          small ? el('i', { class: `swatch ${COLOURS[i % COLOURS.length]}` }) : null,
          whole(i + 1),
        ),
        el('td', {}, whole(long)),
        el('td', {}, percent(share, share < 0.01 ? 1 : 0)),
        el(
          'td',
          {},
          button(it`Guardala`, () => set(first), { 'aria-label': it`Guardala: figura ${whole(i + 1)}` }),
        ),
      ),
    ),
  );
}
function renew() {
  state.net = weave(state, state.seed);
  wood.chosen = Math.min(wood.chosen ?? 0, state.n - 1);
  state.width = Math.max(260, frame.clientWidth);
  wood.fit(state.net, state.width);
  study();
  dusk();
}
function another() {
  state.seed += 1;
  state.turn = 0;
  renew();
}
function turnOver(answer) {
  const { net } = state;
  const lamp = wood.chosen;
  net.rules[lamp] = net.rules[lamp].map((v, i) => (i === answer ? 1 - v : v));
  state.twin = null;
  foresee();
  study();
  write();
  rule.querySelectorAll('.case')[answer]?.focus();
  animate();
}

// ---- The hand of the reader
const spot = (view, { clientX, clientY }) => {
  const box = view.canvas.getBoundingClientRect();
  const scale = view.width / box.width;
  return view.under((clientX - box.left) * scale, (clientY - box.top) * scale);
};
wood.canvas.addEventListener('click', event => {
  const lamp = spot(wood, event);
  if (lamp !== null) flip(lamp);
});
wood.canvas.addEventListener('keydown', event => {
  const { n } = state;
  const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
  if (by) {
    wood.chosen = (wood.chosen + by + n) % n;
    write();
    animate();
  } else if (event.key === ' ') flip(wood.chosen);
  else return;
  event.preventDefault();
});
basins.canvas.addEventListener('click', event => {
  const one = spot(basins, event);
  if (one !== null) set(asState(one, state.n));
});

// ---- The page
/** A menu: options as [value, text]. */
function menu(label, name, options, read = value => value) {
  const field = el(
    'select',
    {},
    options.map(([value, text]) => el('option', { value, selected: state[name] === value }, text)),
  );
  field.addEventListener('change', () => {
    state[name] = read(field.value);
    renew();
  });
  return el('label', { class: 'menu' }, el('span', {}, label), field);
}
const choice = (label, name, [min, max, step], show) =>
  slider({
    label,
    min,
    max,
    step,
    value: state[name],
    show,
    change: value => {
      state[name] = value;
      if (name !== 'speed') renew();
    },
  });
const table = () =>
  el(
    'table',
    {},
    el('caption', {}, it`Le figure di questa rete`),
    el(
      'thead',
      {},
      el(
        'tr',
        {},
        [it`figura`, it`rintocchi`, it`sere che vi conducono`].map(text => el('th', { scope: 'col' }, text)),
        el('td'),
      ),
    ),
    rows,
  );
header();
offline();
mapped.append(
  el('h2', {}, it`La mappa di tutti gli stati`),
  el(
    'p',
    {},
    it`Ogni punto è uno stato dell’intero bosco, e una linea lo unisce a quello che lo segue. Tutte le vie entrano in un anello. Gli stati dello stesso colore finiscono nella stessa figura, e formano il suo bacino. Il segno chiaro indica dove si trova ora la rete, e il cammino che le resta. Si tocchi un punto per cominciare da lì.`,
  ),
  el('div', { class: 'map-frame' }, basins.canvas),
);
$('lamps').replaceChildren(
  el(
    'div',
    { class: 'tools' },
    menu(
      it`Lampade`,
      'n',
      [6, 8, 10, 30, 60, 100].map(n => [n, whole(n)]),
      Number,
    ),
    menu(it`Regole`, 'kind', [
      ['random', it`a caso`],
      ['nested', it`annidate`],
    ]),
    button(it`Altra rete`, another),
    button(it`Altra sera`, dusk),
  ),
  el(
    'div',
    { class: 'table-of-lamps' },
    el(
      'div',
      {},
      frame,
      el(
        'div',
        { class: 'tools', role: 'group', 'aria-label': it`Comandi` },
        play,
        button(it`Un rintocco`, () => {
          pause();
          step();
          animate();
        }),
        button(it`Un errore a caso`, () => flip(generator(state.t + state.seed * 77).below(state.n))),
      ),
      numbers,
      said,
    ),
    el(
      'div',
      { class: 'side' },
      choice(it`Lampade osservate da ciascuno`, 'K', [0, 6, 1], whole),
      choice(it`Frequenza della risposta «accesa»`, 'lit', [0.5, 0.95, 0.05], value => number(value, 2)),
      choice(it`Rintocchi al secondo`, 'speed', [1, 12, 1], whole),
      el('h2', {}, it`La regola di una lampada`),
      rule,
    ),
  ),
  el(
    'div',
    { class: 'told' },
    el('section', {}, el('h2', {}, it`Il registro`), el('div', {}, book.canvas)),
    el('section', {}, table(), about),
  ),
  mapped,
  crowdOf(() => state.lit),
);
renew();
new MutationObserver(() => {
  for (const view of [wood, book, basins]) view.dress();
  book.draw();
  write();
  animate();
}).observe(document.documentElement, { attributeFilter: ['data-theme'] });
addEventListener('resize', () => {
  if (Math.abs(frame.clientWidth - state.width) > 60) renew();
});
document.documentElement.dataset.ready = 'true';
