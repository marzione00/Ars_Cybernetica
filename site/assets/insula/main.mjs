// Insula Nova: an island on which species are introduced and taken away, and eight experiments that have become famous are
// made again. Here the parts are put together: the view, the time, the hand of the reader, the panels, the sheets.
import { $, button, el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { percent, whole } from '../common/numbers.mjs';
import { drawer } from '../play/drawer.mjs';
import { attend, fill, film, inSight, lay, menu } from '../play/page.mjs';
import { NARROW, drawings, preferred, shownIn, views } from '../play/scene.mjs';
import { Sound } from '../play/sound.mjs';
import { Course } from './course.mjs';
import { experimentOf } from './experiments.mjs';
import { Flat } from './flat.mjs';
import { HISTORY } from './history.mjs';
import { Climate, Notebook, People } from './panels.mjs';
import { complete } from './record.mjs';
import { Relief } from './relief.mjs';
import { Choice, Comparison, Story } from './sheets.mjs';
import { Trends } from './trends.mjs';
import { PEOPLE, SEASONS, STRIKES } from './words.mjs';

const SPEEDS = { slow: 2, usual: 6, fast: 20 }; // seasons in a second
const SMOOTH = 8; // seasons in a second beyond which nobody could follow the steps of a goat
const LEAP = 10; // years
const BACKDROP = 50; // years that the island behind the first sheet has lived

const state = { playing: false, last: 0, speed: 'usual', held: null, other: false, seed: 1 };
const course = new Course();
const scene = $('insula');
const sound = new Sound();
let view = null;

// ---- What is written
const count = el('p', { class: 'numbers' });
const said = el('p', { class: 'said', role: 'status' });
const say = text => {
  said.textContent = text;
};
const play = button(it`Avvia`, () => (state.playing ? pause() : start()), { class: 'primary' });
/** The island that is looked at: the one of the reader, or the control. */
const seen = () => (state.other && course.control ? course.control : course.world);
const needed = () => course.trial?.waiting?.needs ?? null;

function write() {
  const { world, control, trial } = course;
  const { now, season } = world;
  count.textContent = it`anno ${String(world.year)}, ${SEASONS[season]} · verde ${percent(now.green, 0)} · insetti ${whole(now.insects)}`;
  if (trial && !trial.over)
    count.textContent += ` · ${it`passaggio ${whole(trial.step + 1)} di ${whole(trial.experiment.steps.length)}`}`;
  people.show(world, state.held, needed());
  climate.show(world, needed());
  other.hidden = !control;
  other.setAttribute('aria-pressed', String(state.other));
  scene.classList.toggle('controlled', state.other);
}
/** What changes only once a year, or because of the reader. */
function review() {
  trends.show(course);
  notebook.show(course);
  write();
}

// ---- The time
function season() {
  const { from, made } = course.season();
  const rate = SPEEDS[state.speed];
  view.show(seen(), from, rate > SMOOTH ? 0 : 1000 / rate);
  if (course.world.season === 0) review();
  else write();
  if (made) reached(made);
}
const passing = film(now => {
  const lasts = 1000 / SPEEDS[state.speed];
  if (state.playing && now - state.last >= lasts) {
    state.last = now - ((now - state.last) % lasts);
    season();
  }
  return state.playing && inSight(scene);
});
function start() {
  hold(null);
  state.playing = true;
  state.last = performance.now();
  play.textContent = it`Ferma`;
  passing();
}
function pause() {
  state.playing = false;
  play.textContent = it`Avvia`;
}
function leap() {
  hold(null);
  say(it`Sono trascorsi altri dieci anni.`);
  const made = course.leap(LEAP);
  view.show(seen());
  review();
  if (made) reached(made);
}
/** A step of the experiment has been made. */
function reached(name) {
  const { trial } = course;
  const { steps } = HISTORY[trial.experiment.name];
  const next = trial.waiting ? steps[trial.waiting.name][0] : '';
  say(`${steps[name][1](trial.notes, trial.reached.at(-1))} ${next}`.trim());
  sound.note({ pitch: 523, wave: 'triangle', lasts: 0.9, loud: 0.22 });
  sound.note({ pitch: 784, wave: 'triangle', lasts: 1.2, loud: 0.18, after: 0.12 });
  review();
  if (!trial.over) return;
  pause();
  complete(trial.experiment.name);
  compare();
}

// ---- The hand of the reader
const anywhere = button(it`In un punto qualunque`, () => put(state.held, undefined));
const leave = button(it`Lascia`, () => hold(null));
const hand = el('div', { class: 'keys', hidden: true }, anywhere, leave);
function hold(name) {
  state.held = name;
  hand.hidden = !name;
  if (name) {
    say(it`${PEOPLE[name].name}: si tocchi il punto dell’isola nel quale introdurre la specie.`);
    if (scene.clientWidth <= NARROW) scene.classList.add('closed');
  }
  write();
}
function put(name, place) {
  const settled = course.deed(name, world => world.bring(name, place));
  say(
    settled
      ? it`Introdotta sull’isola: ${PEOPLE[name].name}.`
      : it`${PEOPLE[name].name}: in questo punto non trova di che vivere.`,
  );
  if (settled) sound.note({ pitch: 330, bends: 1.5, lasts: 0.4, loud: 0.2 });
  touched();
}
function remove(name) {
  course.deed('-' + name, world => world.remove(name));
  say(it`Tolta dall’isola: ${PEOPLE[name].name}.`);
  touched();
}
function strike(what) {
  course.deed(what, world => world.strike(what));
  say(STRIKES[what].done);
  if (what === 'lava') {
    view.erupt();
    sound.note({ pitch: 55, wave: 'triangle', bends: 0.6, lasts: 2.4, loud: 0.5 });
  }
  sound.rustle({ from: what === 'fire' ? 1800 : 500, to: 180, lasts: 1.6, loud: 0.3 });
  touched();
}
/** What a step of an experiment asks for, from its own command. */
function act(needs) {
  if (needs.startsWith('-')) remove(needs.slice(1));
  else if (needs in STRIKES) strike(needs);
  else if (needs in PEOPLE) hold(needs);
  else tools.open('climate');
}
/** Something has been done: the island is shown again, and a step may have been made. */
function touched() {
  const made = course.judge();
  view.show(seen());
  review();
  if (made) reached(made);
}
const hands = {
  pick(place) {
    if (state.held) put(state.held, place);
  },
};

// ---- Which island
const chance = () => 1 + Math.floor(Math.random() * 1e6);
/** Another island begins. */
function begin(make, text) {
  pause();
  for (const sheet of [choice, story, comparison]) sheet.leave();
  Object.assign(state, { held: null, other: false });
  hand.hidden = true;
  make();
  view.show(seen());
  say(text);
  review();
  overview(false);
}
function freely(size = course.world?.size ?? 'large') {
  state.seed = chance();
  if (location.hash) history.replaceState(null, '', location.pathname);
  begin(
    () => course.free({ size, seed: state.seed }),
    it`Un’isola di roccia nuda. Il tempo si avvia con il primo comando.`,
  );
}
function experiment(name) {
  state.seed = chance();
  history.replaceState(null, '', '#' + name);
  begin(() => course.experiment(name, state.seed), HISTORY[name].steps[experimentOf(name).steps[0].name][0]);
  tools.open('notebook');
  if (scene.clientWidth <= NARROW) scene.classList.add('closed');
}
/** An island in the address of the page: that of an experiment. */
function addressed() {
  const name = location.hash.slice(1);
  if (!experimentOf(name)) return false;
  experiment(name);
  story.tell(name, covered());
  return true;
}
const covered = () => [scene.querySelector('.board'), tools.node, dock, vista];
const choose = () => {
  pause();
  choice.open(covered());
};
const compare = () => comparison.tell(course.trial, covered());

// ---- The view
/** In relief where the browser can, or where the reader asks for it. */
function look(kind, forced = false) {
  try {
    view = kind === 'flat' ? new Flat(hands) : new Relief(hands, forced);
  } catch {
    view = new Flat(hands);
  }
  scene.querySelector('.board')?.remove();
  scene.prepend(view.node);
  scene.classList.toggle('flat', Boolean(view.flat));
  shownIn(drawing, view);
}
const drawing = drawings(kind => {
  look(kind, true);
  view.show(seen());
  overview(false);
});
/** The whole island, in the part of the page that nothing covers. */
function overview(softly = !still()) {
  const [wide, high] = [scene.clientWidth, scene.clientHeight];
  const narrow = wide <= NARROW;
  const top = scene.querySelector('.titles').offsetHeight + 10;
  const room = narrow
    ? { left: 0, right: wide, top, foot: high - dock.offsetHeight - 60 }
    : {
        left: 10,
        right: wide - tools.node.offsetWidth - 24,
        top: view.flat ? top + 20 : 30,
        foot: high - dock.offsetHeight - 20,
      };
  view.whole({ ...room, foot: Math.max(room.foot, room.top + 120) }, softly);
}

// ---- The page
const people = new People({ hold: name => hold(state.held === name ? null : name), remove });
const climate = new Climate({
  set(name, value) {
    course.set(name, value);
    touched();
  },
  strike,
});
const trends = new Trends();
const notebook = new Notebook({
  act,
  choose,
  retell: () => story.tell(course.trial.experiment.name, covered()),
  close: compare,
  again: () => (course.trial ? experiment(course.trial.experiment.name) : freely()),
  another: size => freely(size),
  part() {
    course.part();
    say(it`Un’isola uguale a questa prosegue per conto proprio, e nessun intervento la riguarda.`);
    review();
  },
});
const choice = new Choice({ opens: open, free: () => freely('large'), returns: () => freely('large') });
const story = new Story({ begin: () => {}, choose });
const comparison = new Comparison({
  address: path => `${path.replace('#', '/#')}`,
  choose,
  returns: () => {},
});
function open(name) {
  experiment(name);
  story.tell(name, covered());
}
const tools = drawer(scene, [
  ['notebook', it`Isola`, notebook.node],
  ['people', it`Specie`, people.node],
  ['climate', it`Ambiente`, climate.node],
  ['trends', it`Andamento`, el('div', {}, trends.node, el('div', { class: 'choices' }, drawing))],
]);
const other = button(
  it`Controllo`,
  () => {
    state.other = !state.other;
    view.show(seen());
    write();
  },
  { 'aria-label': it`Isola di controllo` },
);
const vista = views(
  button(it`Isola intera`, () => overview()),
  by => view.approach(by),
);
vista.append(other, sound.button);
const pace = menu(
  it`Rapidità`,
  [
    ['slow', it`lenta`],
    ['usual', it`ordinaria`],
    ['fast', it`rapida`],
  ],
  speed => Object.assign(state, { speed }),
  state.speed,
);
const dock = el(
  'div',
  { class: 'dock' },
  said,
  hand,
  el('div', { class: 'keys' }, play, button(it`Avanti di dieci anni`, leap), pace),
);
scene.querySelector('.titles').append(count);
lay('insula-parts', vista, tools.node, dock, choice.node, story.node, comparison.node);
fill(scene);
const { kind, forced } = preferred();
look(kind, forced);
tools.open('notebook');
if (innerWidth <= NARROW) scene.classList.add('closed');
if (!addressed()) {
  freely('large');
  course.leap(BACKDROP);
  view.show(seen());
  review();
  choose();
}
addEventListener('hashchange', addressed);
attend({ dress: () => view.dress(), room: () => scene.clientWidth, renew: () => overview(false) });
for (const event of ['resize', 'scroll'])
  addEventListener(
    event,
    () => {
      view.awake();
      if (state.playing) passing();
    },
    { passive: true },
  );
document.documentElement.dataset.ready = 'true';
