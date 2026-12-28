// The course of a match in time: a person is waited for, the species that choose by themselves take a moment, the island
// breathes. What is seen and heard of it is of the page, which is told of every step.
import { still } from '../common/dom.mjs';
import { GUIDE } from './guide.mjs';
import { moments } from './moments.mjs';
import { choose, proceed } from './rivals.mjs';
import { NEAR, colonies } from './rules.mjs';
import { keep } from './saved.mjs';
import { last } from './story.mjs';

const PAUSES = { evolve: 1300, book: 260, act: 1200, breath: 700 }; // milliseconds before what a species decides by itself
const EXHALED = 900; // milliseconds from the breath of the colonies to what follows from it
export const PLACED = ['till', 'contend', 'spread']; // the actions that are applied to a territory

/** The territory from which a new colony comes. */
function nursery(match, species, to) {
  const many = from => colonies(match, from, species);
  return many(to) ? to : NEAR[to].reduce((a, b) => (many(b) > many(a) ? b : a));
}
export class Course {
  /** page: draw(told, seeds), where told are the territories of the last move and seeds the ways of its new colonies;
   *  ask(told, seeds), when a person has to choose; say(text); done(what), for each decision, { kind, species, action,
   *  to }; exhale(sign) and breathed(sign, moments), for the two halves of the end of a turn; opened(), when a turn
   *  begins; ended(). */
  constructor(page) {
    this.page = page;
    this.session = null;
  }
  begin(session, guided = false) {
    Object.assign(this, { session, guided, told: [], seeds: [] });
    keep(session);
    this.page.opened();
    this.next();
  }
  /** The species of a person who is asked to choose now, or null. Who restrains itself has nothing more to choose. */
  get asked() {
    const { players, now } = this.session;
    return players[now?.species] === 'person' && now.action !== 'rest' ? now.species : null;
  }
  later(does, pause) {
    clearTimeout(this.timer);
    this.timer = setTimeout(does, pause);
  }
  /** Stops, until next(). */
  rest() {
    clearTimeout(this.timer);
  }
  /** What comes now: a person is asked, a species decides by itself, the island breathes. */
  next() {
    clearTimeout(this.timer);
    const { session, page, told, seeds } = this;
    const { now } = session;
    Object.assign(this, { told: [], seeds: [] });
    if (!now) return page.ended();
    if (this.asked !== null) return page.ask(told, seeds);
    page.draw(told, seeds);
    if (now.kind === 'breath') return this.later(() => this.breathe(), PAUSES.breath);
    return this.later(() => this.act(choose(session)), PAUSES[now.kind]);
  }
  /** Carries out a decision, of a person or of a species that chooses by itself. */
  act(choice) {
    const { session, page } = this;
    if (!session.accepts(choice)) return;
    const { kind, species, action } = session.now;
    this.told = kind === 'act' && PLACED.includes(action) && choice !== null ? [choice].flat() : [];
    this.seeds =
      action === 'spread'
        ? this.told.map(to => ({ species, from: nursery(session.match, species, to), to }))
        : [];
    session.decide(choice);
    if (kind !== 'book') page.say(last(session));
    if (choice !== null) page.done({ kind, species, action, to: choice });
    keep(session);
    this.next();
  }
  breathe() {
    const { session, page } = this;
    const before = session.match;
    const sign = before.eruptions[before.turn];
    page.exhale(sign);
    this.later(
      () => {
        session.breathe();
        page.say(last(session));
        keep(session);
        page.draw();
        page.breathed(sign, moments(before, session.match));
        if (session.now) page.opened();
        this.later(() => this.next(), PAUSES.act * 1.6);
      },
      still() ? 0 : EXHALED,
    );
  }
  /** Everything that does not need a person, at once. */
  hurry() {
    clearTimeout(this.timer);
    const { session } = this;
    while (session.now && this.asked === null) proceed(session);
    keep(session);
    this.next();
  }
  /** The last decision of a person that can be taken back: its place in the list, or -1. */
  get undone() {
    const { log, who, players } = this.session;
    return who.findLastIndex((species, i) => players[species] === 'person' && log[i] !== true);
  }
  /** Takes back the last decision of a person; what follows from it is forgotten. */
  back() {
    const i = this.undone;
    if (i < 0) return;
    clearTimeout(this.timer);
    this.session = this.session.back(i);
    while (this.session.now?.kind === 'breath') this.session.breathe();
    Object.assign(this, { told: [], seeds: [] });
    keep(this.session);
    this.next();
  }
  /** What the guide says now, if the match is the guided one: { choice, text }; the last step leaves the choice free. */
  get advice() {
    if (!this.guided) return null;
    const { log, who, players } = this.session;
    const own = who.filter((species, i) => players[species] === 'person' && log[i] !== true);
    return GUIDE[own.length] ?? null;
  }
  /** Whether the guide leaves no choice. */
  get bound() {
    return this.advice?.choice !== undefined;
  }
}
