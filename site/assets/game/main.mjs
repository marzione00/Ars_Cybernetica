// «Coabitanti»: the page of the game. The species that a person governs wait for the reader, the others choose by
// themselves; the board, the track, the air and the story are drawn from the same match.
import { $, button, el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { recall, remember } from '../common/memory.mjs';
import { number, whole } from '../common/numbers.mjs';
import { drawer } from '../play/drawer.mjs';
import { attend, fill, lay } from '../play/page.mjs';
import { Air, foreseen } from './air.mjs';
import { Flat, described } from './flat.mjs';
import { GUIDE, SEED as GUIDED } from './guide.mjs';
import { EACH, SEEDS, SHIFT, targets } from './moves.mjs';
import { People } from './people.mjs';
import { Place } from './place.mjs';
import { Relief } from './relief.mjs';
import { CARES, choose } from './rivals.mjs';
import { NEAR, SPECIES, TURNS, colonies, warmth } from './rules.mjs';
import { keep, resumed } from './saved.mjs';
import { Session } from './session.mjs';
import { Setup } from './setup.mjs';
import { Story, last, ranking } from './story.mjs';
import { Track } from './track.mjs';
import { ACTIONS, ENDINGS, PEOPLE } from './words.mjs';

const PAUSES = { book: 260, act: 1200, breath: 700 }; // milliseconds before what a species decides by itself
const EXHALED = 900; // milliseconds from the breath of the colonies to what follows from it
const DRAWN = 'disegno';
const NARROW = 760; // pixels: the panels begin closed
const PLACED = ['till', 'contend', 'spread']; // the actions that are applied to a territory

const scene = $('game');
const state = { session: null, picked: [], offered: [], shown: null, timer: 0, guided: false };
let view = null;

// ---- What is written
const count = el('p', { class: 'numbers' });
const said = el('p', { class: 'said', role: 'status' });
const choices = el('div', {
  class: 'keys choices-of-turn',
  role: 'group',
  'aria-label': it`Scelte del turno`,
});
const track = new Track(action => act(action));
const [air, people, story, place] = [new Air(), new People(), new Story(), new Place()];
const setup = new Setup({
  begin: options => begin(new Session({ ...options, seed: chance() })),
  guided: () =>
    begin(new Session({ seed: GUIDED, players: ['person', ...SPECIES.slice(1).map(() => 'selfish')] }), true),
  prefer,
});
const undo = button(it`Annulla`, back);
const jump = button(it`Avanti veloce`, hurry);

/** Who is asked to choose now, if it is a person. Who restrains itself has nothing more to choose. */
const asked = () => {
  const { players, now } = state.session;
  return players[now?.species] === 'person' && now.action !== 'rest' ? now.species : null;
};
/** Draws everything. told: the territories of the last move; seeds: from where its new colonies come. */
function draw(told = [], seeds = []) {
  const { session, picked, offered } = state;
  const { match, now } = session;
  view.show(
    match,
    { offered, chosen: picked, told: state.shown === null ? told : [...told, state.shown] },
    seeds,
  );
  air.show(match, asked() ?? firstPerson());
  people.show(session);
  story.show(session);
  place.show(match, state.shown);
  const booking = now?.kind === 'book' && asked() !== null;
  track.show(session, booking ? session.bookable : [], booking ? (advice()?.choice ?? null) : null);
  const [degrees, then] = [warmth(match), foreseen(match)].map(v => number(v, 1));
  count.textContent = match.over
    ? it`partita conclusa · ${degrees}°`
    : it`turno ${whole(match.turn + 1)} di ${whole(TURNS)} · ${degrees}° · a fine turno ${then}°`;
  undo.disabled = lastOwn() < 0;
  jump.hidden = asked() !== null || Boolean(match.over);
}
const firstPerson = () => {
  const found = state.session.players.indexOf('person');
  return found < 0 ? null : found;
};
const offer = (...buttons) => choices.replaceChildren(...buttons);

// ---- The course of a match
const later = (does, pause) => {
  clearTimeout(state.timer);
  state.timer = setTimeout(does, pause);
};
function begin(session, guided = false) {
  Object.assign(state, { session, guided, shown: null });
  view.fresh();
  setup.write(session.players);
  keep(session);
  next();
}
/** What comes now: a person is asked, a species decides by itself, the island breathes. */
function next() {
  clearTimeout(state.timer);
  const { session } = state;
  Object.assign(state, { picked: [], offered: [] });
  const { now } = session;
  if (!now) return end();
  if (asked() !== null) return ask();
  offer();
  draw(state.told, state.seeds);
  Object.assign(state, { told: [], seeds: [] });
  if (now.kind === 'breath') return later(breathe, PAUSES.breath);
  return later(() => act(choose(session, CARES[session.players[now.species]])), PAUSES[now.kind]);
}
/** Carries out a decision, of a person or of a species that chooses by itself. */
function act(choice) {
  const { session } = state;
  if (!session.accepts(choice)) return;
  const { kind, species, action } = session.now;
  const places = kind === 'act' && PLACED.includes(action) && choice !== null ? [choice].flat() : [];
  state.seeds =
    action === 'spread' ? places.map(to => ({ species, from: nursery(session.match, species, to), to })) : [];
  state.told = places;
  state.shown = null;
  session.decide(choice);
  if (kind === 'act') said.textContent = last(session);
  keep(session);
  next();
}
/** The territory from which a new colony comes. */
function nursery(match, species, to) {
  const many = from => colonies(match, from, species);
  return many(to) ? to : NEAR[to].reduce((a, b) => (many(b) > many(a) ? b : a));
}
function breathe() {
  const { session } = state;
  view.exhale();
  later(
    () => {
      session.breathe();
      said.textContent = last(session);
      keep(session);
      draw();
      later(next, PAUSES.act * 1.6);
    },
    still() ? 0 : EXHALED,
  );
}
/** Everything that does not need a person, at once. */
function hurry() {
  clearTimeout(state.timer);
  const { session } = state;
  while (session.now && asked() === null) {
    const { kind, species } = session.now;
    if (kind === 'breath') session.breathe();
    else session.decide(choose(session, CARES[session.players[species]]));
  }
  keep(session);
  next();
}
function end() {
  const { session } = state;
  offer(
    button(it`Un’altra isola`, () => begin(new Session({ ...session.kept, seed: chance() })), {
      class: 'primary',
    }),
  );
  draw();
  said.textContent = `${ENDINGS[session.match.over]} ${it`Punti: ${ranking(session.match)}.`}`;
  tools.open('story');
}
/** Takes back the last decision of a person; what follows from it is forgotten. */
const lastOwn = () => {
  const { log, who, players } = state.session;
  return who.findLastIndex((species, i) => players[species] === 'person' && log[i] !== true);
};
function back() {
  const i = lastOwn();
  if (i < 0) return;
  clearTimeout(state.timer);
  state.session = state.session.back(i);
  while (state.session.now?.kind === 'breath') state.session.breathe();
  Object.assign(state, { shown: null, told: [], seeds: [] });
  keep(state.session);
  next();
}
const chance = () => 1 + Math.floor(Math.random() * 1e6);

// ---- The choices of a person
/** What the guide says now, if the match is the guided one: { choice, text }; the last step leaves the choice free. */
function advice() {
  if (!state.guided) return null;
  const { log, who, players } = state.session;
  return GUIDE[who.filter((species, i) => players[species] === 'person' && log[i] !== true).length] ?? null;
}
/** Whether the guide leaves no choice. */
const bound = () => advice()?.choice !== undefined;
function ask() {
  const { session } = state;
  const { kind, species, action } = session.now;
  const { name } = PEOPLE[species];
  const { choice, text } = advice() ?? {};
  if (kind === 'book') {
    offer();
    const which = session.booked(species).length + 1;
    said.textContent = text ?? it`${name} prenota un’azione, ${whole(which)} di ${whole(EACH)}.`;
  } else {
    const { ask: question, none } = ACTIONS[action];
    const free = targets(session.match, species, action);
    if (PLACED.includes(action)) state.offered = choice === undefined ? free : [choice].flat();
    said.textContent = text ?? `${name}. ${free.length ? question : none}`;
    offer(...options(species, action, free), giveUp(free.length));
  }
  draw(state.told, state.seeds);
  Object.assign(state, { told: [], seeds: [] });
  return undefined;
}
const giveUp = some => button(some ? it`Rinuncia` : it`Continua`, () => act(null), { disabled: bound() });
/** The buttons of the choices that are not places. */
function options(species, action, free) {
  const { match } = state.session;
  const one = (label, to) => button(label, () => act(to), { disabled: bound() && advice().choice !== to });
  if (action === 'adapt') {
    const warmer = match.best[species] + SHIFT;
    const colder = match.best[species] - SHIFT;
    return [
      one(it`Più caldo, ${number(warmer, 0)}°`, SHIFT),
      one(it`Più freddo, ${number(colder, 0)}°`, -SHIFT),
    ];
  }
  return action === 'join' ? free.map(other => one(it`Con ${PEOPLE[other].name}`, other)) : [];
}
/** A territory has been touched: it is chosen, if it is among those that are offered, or it is told what is there. */
function pick(where) {
  const { session, offered, picked } = state;
  const wanted = [...picked, where];
  if (offered.includes(where)) {
    if (session.now.action !== 'spread') return act(where);
    if (session.accepts(wanted)) {
      if (wanted.length === SEEDS) return act(wanted);
      state.picked = wanted;
      if (bound()) state.offered = offered.filter(one => one !== where);
      offer(
        button(it`Basta una`, () => act(wanted), { disabled: bound() }),
        button(it`Cambia`, () => next()),
      );
      said.textContent = it`Si tocchi il secondo territorio, oppure lo stesso.`;
      return draw();
    }
  }
  state.shown = state.shown === where ? null : where;
  return draw();
}
/** The keyboard has reached a territory. */
function point(where) {
  said.textContent = described(state.session.match, where);
  place.show(state.session.match, where);
}

// ---- The view
/** In relief where the browser can, or where the reader asks for it. */
function look(kind, forced = false) {
  const hands = { pick, point };
  try {
    view = kind === 'flat' ? new Flat(hands) : new Relief(hands, forced);
  } catch {
    view = new Flat(hands);
  }
  scene.querySelector('.board')?.remove();
  scene.prepend(view.node);
  scene.classList.toggle('flat', Boolean(view.flat));
  setup.drawing.querySelector('select').value = view.flat ? 'flat' : 'relief';
}
function prefer(kind) {
  remember(DRAWN, kind);
  look(kind, true);
  draw();
  overview(false);
}

/** The whole island, in the part of the page that nothing covers. */
function overview(softly) {
  if (view.flat) return;
  const [wide, high] = [scene.clientWidth, scene.clientHeight];
  const narrow = wide <= NARROW;
  const covered = narrow ? 0 : scene.querySelector('.drawer').offsetWidth + 18;
  const foot = high - scene.querySelector('.dock').offsetHeight - (narrow ? 60 : 20);
  view.whole({ left: 0, right: wide - covered, top: narrow ? 70 : 20, foot }, softly);
}

// ---- The page
const tools = drawer(scene, [
  ['air', it`Aria`, air.node],
  ['people', it`Specie`, people.node],
  ['story', it`Storia`, story.node],
  ['setup', it`Partita`, setup.node],
]);
const zoom = (label, sign, by) =>
  button(sign, () => view.approach(by), { 'aria-label': label, class: 'zoom' });
scene.querySelector('.titles').append(count, place.node);
lay(
  'game-parts',
  el(
    'div',
    { class: 'views', role: 'group', 'aria-label': it`Vista` },
    button(it`Isola intera`, () => overview()),
    zoom(it`Avvicina`, '+', 0.8),
    zoom(it`Allontana`, '−', 1.25),
  ),
  tools.node,
  el('div', { class: 'dock' }, said, el('div', { class: 'keys' }, jump, undo), choices, track.node),
);
fill(scene);
const wanted = recall(DRAWN);
look(wanted === 'flat' ? 'flat' : 'relief', wanted === 'relief');
tools.open('air');
if (innerWidth <= NARROW) scene.classList.add('closed');
begin(resumed() ?? new Session({ ...setup.options, seed: chance() }));
overview(false);
attend({ dress: () => view.dress(), room: () => scene.clientWidth, renew: () => overview(false) });
for (const event of ['resize', 'scroll']) addEventListener(event, () => view.awake(), { passive: true });
document.documentElement.dataset.ready = 'true';
