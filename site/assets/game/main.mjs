// «Coabitanti»: the page of the game. The island, the track, the panels and the sheets are drawn from the same match,
// whose course is in course.mjs.
import { $, button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';
import { drawer } from '../play/drawer.mjs';
import { attend, fill, lay } from '../play/page.mjs';
import { NARROW, preferred, shownIn, views } from '../play/scene.mjs';
import { Sound } from '../play/sound.mjs';
import { Air, foreseen } from './air.mjs';
import { Asking } from './asking.mjs';
import { Course } from './course.mjs';
import { Flat, described } from './flat.mjs';
import { forecast } from './forecast.mjs';
import { held } from './goals.mjs';
import { SEED as GUIDED } from './guide.mjs';
import { Hand } from './hand.mjs';
import { Herald } from './herald.mjs';
import { HISTORY } from './history.mjs';
import { SCENARIOS } from './laws.mjs';
import { Meters } from './meters.mjs';
import { People } from './people.mjs';
import { Place } from './place.mjs';
import { bestOf, record, won } from './record.mjs';
import { Relief } from './relief.mjs';
import { SPECIES, warmth } from './rules.mjs';
import { resumed } from './saved.mjs';
import * as score from './score.mjs';
import { Session } from './session.mjs';
import { Setup } from './setup.mjs';
import { Ages, Finale, Opening } from './sheets.mjs';
import { Story, ranking } from './story.mjs';
import { Track } from './track.mjs';
import { ENDINGS } from './words.mjs';

const ALL = '#eta'; // the address that opens the list of the ages; HISTORY has those of each one
const scene = $('game');
const chance = () => 1 + Math.floor(Math.random() * 1e6);
let view = null;
let shown = null; // the territory of which something is told

// ---- What the page is made of
const count = el('p', { class: 'numbers' });
const said = el('p', { class: 'said', role: 'status' });
const say = text => (said.textContent = text);
const sound = new Sound();
const [air, people, story, place] = [new Air(), new People(), new Story(), new Place()];
const [meters, herald] = [new Meters(), new Herald()];
const course = new Course({
  draw(told, seeds) {
    asking.clear();
    draw(told, seeds);
  },
  ask(told, seeds) {
    asking.ask();
    draw(told, seeds);
  },
  say,
  done({ kind, species, action, to }) {
    shown = null;
    if (kind === 'book') return score.booked(sound, species);
    view.gestures({ kind: action ?? kind, species, to });
    return kind === 'evolve' ? score.evolved(sound, species) : score.done(sound, species, action, to);
  },
  exhale(sign) {
    view.exhale();
    score.breath(sound, sign);
  },
  breathed(sign, found) {
    view.gestures({ kind: 'sign', sign });
    for (const one of found) herald.moment(one);
    if (found.length) score.moment(sound, found[0].kind);
  },
  opened() {
    if (course.session.match.law.id) herald.turn(course.session.match);
  },
  ended,
});
const asking = new Asking(course, { changed: () => draw(), say });
const track = new Track(action => course.act(action));
const hand = new Hand(mutation => course.act(mutation));
const undo = button(it`Annulla`, () => course.back());
const jump = button(it`Avanti veloce`, () => {
  herald.silent();
  course.hurry();
});

// ---- The matches
function begin(options, guided) {
  const session = options instanceof Session ? options : new Session(options);
  shown = null;
  view.fresh();
  view.wander(false);
  finale.hide();
  herald.silent();
  scene.classList.remove('ended');
  scene.classList.toggle('scenario', Boolean(session.scenario));
  if (!session.scenario) setup.write(session);
  course.begin(session, guided);
  overview(false);
}
const free = () => begin({ ...setup.options, seed: chance() });
const guided = () =>
  begin({ seed: GUIDED, players: ['person', ...SPECIES.slice(1).map(() => 'selfish')] }, true);
const play = (scenario, level, seed) => begin({ scenario, level, seed });
/** The island of a scenario behind a sheet; whoever leaves the sheet finds the match that was there. */
function behind(scenario) {
  course.rest();
  herald.silent();
  finale.hide();
  scene.classList.remove('ended');
  view.fresh();
  view.show(new Session({ scenario }).match);
  view.wander(true);
}
const covered = () => [view.node, vista, tools.node, dock];
function opens(scenario) {
  behind(scenario);
  opening.tell(scenario);
  opening.open(covered());
}
/** The list of the ages, over the first island where there is still something to win. */
function lists() {
  const all = record();
  behind(SCENARIOS.find(name => !bestOf(all[name]).seals) ?? SCENARIOS.at(-1));
  ages.open(covered());
}
function returns() {
  view.wander(false);
  view.fresh();
  course.next();
}
const ages = new Ages({ opens, guided, free, returns });
const opening = new Opening({ begin: play, ages: lists, returns });
const finale = new Finale({
  again: () => play(course.session.scenario, course.session.level, course.session.seed),
  other: () => play(course.session.scenario, course.session.level, chance()),
  next: opens,
  ages: lists,
  look(match) {
    view.show(match);
    meters.show(match);
  },
});
const setup = new Setup({
  ...{ begin: free, guided, prefer },
  opens() {
    lists();
    ages.node.querySelector('ol button').focus({ preventScroll: true });
  },
});
/** What the address asks for: a scenario, the list of all of them, or nothing. */
function addressed() {
  const scenario = SCENARIOS.find(name => location.hash === '#' + HISTORY[name].path);
  if (scenario) opens(scenario);
  else if (location.hash === ALL) lists();
  return Boolean(scenario) || location.hash === ALL;
}

// ---- What is drawn
/** Draws everything. told: the territories of the last move; seeds: from where its new colonies come. */
function draw(told = [], seeds = []) {
  const { session, asked } = course;
  const { match, now } = session;
  const { offered, picked: chosen } = asking;
  view.show(match, { offered, chosen, told: shown === null ? told : [...told, shown] }, seeds);
  air.show(match, asked ?? firstPerson(session));
  people.show(session);
  story.show(session);
  place.show(match, shown);
  meters.show(match);
  const mine = kind => now?.kind === kind && asked !== null;
  hand.show(mine('evolve') ? session.offers : []);
  track.node.hidden = mine('evolve');
  const booking = mine('book');
  track.show(
    session,
    booking ? session.bookable : [],
    booking ? (course.advice?.choice ?? null) : null,
    booking ? forecast(session) : {},
  );
  write(match);
  undo.disabled = course.undone < 0;
  jump.hidden = asked !== null || Boolean(match.over);
}
function write(match) {
  const [degrees, then] = [warmth(match), foreseen(match)].map(v => number(v, 1));
  const [turn, turns] = [whole(Math.min(match.turn + 1, match.law.turns)), whole(match.law.turns)];
  if (match.over) count.textContent = it`partita conclusa · ${degrees}°`;
  else if (match.law.id) count.textContent = it`turno ${turn} di ${turns}`;
  else count.textContent = it`turno ${turn} di ${turns} · ${degrees}° · a fine turno ${then}°`;
}
function firstPerson({ players }) {
  const found = players.indexOf('person');
  return found < 0 ? null : found;
}
function ended() {
  const { session } = course;
  const { match } = session;
  asking.clear();
  draw();
  say(`${ENDINGS[match.over]} ${it`Punti: ${ranking(match)}.`}`);
  score.ending(sound, match.law.id ? held(match).length : Number(match.over === 'lasted'));
  if (match.law.id) {
    won(session.scenario, session.level ?? 'uncertain', held(match).length);
    scene.classList.add('ended');
    finale.show(session);
    overview(true);
    return;
  }
  asking.node.replaceChildren(
    button(it`Un’altra isola`, () => begin({ ...session.kept, seed: chance() }), { class: 'primary' }),
  );
  tools.open('story');
}

// ---- The view
const hands = {
  /** A territory has been touched: it is chosen, if it is among those that are offered, or it is told what is there. */
  pick(where) {
    if (asking.takes(where)) return;
    shown = shown === where ? null : where;
    draw();
  },
  /** The keyboard has reached a territory. */
  point(where) {
    say(described(course.session.match, where));
    place.show(course.session.match, where);
  },
};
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
  shownIn(setup.drawing, view);
}
function prefer(kind) {
  look(kind, true);
  draw();
  overview(false);
}
/** The whole island, in the part of the page that nothing covers. */
function overview(softly) {
  if (view.flat) return;
  const [wide, high] = [scene.clientWidth, scene.clientHeight];
  const narrow = wide <= NARROW;
  const over = !finale.node.hidden;
  const [side, foot] = [over ? finale.node : tools.node, over ? finale.node : dock];
  const room = narrow
    ? {
        ...{ left: 0, right: wide, top: scene.querySelector('.titles').offsetHeight + 8 },
        // The commands of the view stand over the sea, where the island has no corner.
        foot: high - foot.offsetHeight - (over ? 6 : 34),
      }
    : {
        // The meters of a scenario stand over the corner of the sea that the island leaves free.
        left: meters.node.hidden ? 0 : 220,
        right: wide - side.offsetWidth - 18,
        top: 20,
        foot: high - (over ? 0 : foot.offsetHeight) - 20,
      };
  view.whole({ ...room, foot: Math.max(room.foot, room.top + 120) }, softly);
}

// ---- The page
const tools = drawer(scene, [
  ['air', it`Aria`, air.node],
  ['people', it`Specie`, people.node],
  ['story', it`Storia`, story.node],
  ['setup', it`Partita`, setup.node],
]);
scene.querySelector('.titles').append(count, meters.node, place.node);
const vista = views(
  button(it`Isola intera`, () => overview()),
  by => view.approach(by),
);
vista.append(sound.button);
const dock = el(
  'div',
  { class: 'dock' },
  said,
  el('div', { class: 'keys' }, jump, undo),
  asking.node,
  hand.node,
  track.node,
);
lay('game-parts', herald.node, vista, tools.node, dock, finale.node, opening.node, ages.node);
fill(scene);
const { kind, forced } = preferred();
look(kind, forced);
tools.open('air');
if (innerWidth <= NARROW) scene.classList.add('closed');
const kept = resumed();
begin(kept ?? { ...setup.options, seed: chance() });
if (!addressed() && !kept) opens(SCENARIOS[0]);
addEventListener('hashchange', addressed);
attend({ dress: () => view.dress(), room: () => scene.clientWidth, renew: () => overview(false) });
for (const event of ['resize', 'scroll']) addEventListener(event, () => view.awake(), { passive: true });
document.documentElement.dataset.ready = 'true';
