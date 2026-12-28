// What a person is asked, and with what it answers: the territories that are offered on the island, and the buttons for
// everything that is not a territory.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';
import { PLACED } from './course.mjs';
import { prospect } from './forecast.mjs';
import { EACH, SHIFT, seedsOf, targets } from './moves.mjs';
import { ACTION_WORDS, PEOPLE } from './words.mjs';

export class Asking {
  /** course: where the answers go; changed(): something has to be drawn again; say(text). */
  constructor(course, { changed, say }) {
    Object.assign(this, { course, changed, say });
    this.node = el('div', {
      class: 'keys choices-of-turn',
      role: 'group',
      'aria-label': it`Scelte del turno`,
    });
    this.clear();
  }
  /** Nothing is asked. */
  clear() {
    this.picked = [];
    this.offered = new Map(); // from a territory to how a colony would live there
    this.node.replaceChildren();
  }
  /** Asks what comes now. */
  ask() {
    this.clear();
    const { session, advice } = this.course;
    const { kind, species, action } = session.now;
    const { name } = PEOPLE[species];
    if (kind === 'evolve') return this.say(it`${name} può acquisire una di queste mutazioni.`);
    if (kind === 'book') {
      const which = session.booked(species).length + 1;
      return this.say(advice?.text ?? it`${name} prenota un’azione, ${whole(which)} di ${whole(EACH)}.`);
    }
    const { ask: question, none } = ACTION_WORDS[action];
    const free = targets(session.match, species, action);
    if (PLACED.includes(action)) this.offer(this.course.bound ? [advice.choice].flat() : free);
    this.node.replaceChildren(...this.options(species, action, free), this.giveUp(free.length));
    return this.say(advice?.text ?? `${name}. ${free.length ? question : none}`);
  }
  offer(places) {
    const { match, now } = this.course.session;
    this.offered = new Map(places.map(place => [place, prospect(match, now.species, now.action, place)]));
  }
  giveUp(some) {
    const { course } = this;
    return button(some ? it`Rinuncia` : it`Continua`, () => course.act(null), { disabled: course.bound });
  }
  /** The buttons of the choices that are not places. */
  options(species, action, free) {
    const { course } = this;
    const { match } = course.session;
    const one = (label, to) =>
      button(label, () => course.act(to), { disabled: course.bound && course.advice.choice !== to });
    if (action === 'adapt') {
      const [warmer, colder] = [match.best[species] + SHIFT, match.best[species] - SHIFT];
      return [
        one(it`Più caldo, ${number(warmer, 0)}°`, SHIFT),
        one(it`Più freddo, ${number(colder, 0)}°`, -SHIFT),
      ];
    }
    return action === 'join' ? free.map(other => one(it`Con ${PEOPLE[other].name}`, other)) : [];
  }
  /** A territory has been touched; whether it was among those that are offered, and has been taken. */
  takes(where) {
    const { course, offered, picked } = this;
    if (!offered.has(where)) return false;
    if (course.session.now.action === 'spread') this.sow([...picked, where]);
    else course.act(where);
    return true;
  }
  /** Some of the territories of the new colonies have been chosen: the others are asked, as long as there are some. */
  sow(wanted) {
    const { course, offered } = this;
    const { session, bound } = course;
    const left = [...offered].filter(([place]) =>
      bound ? !wanted.includes(place) : session.accepts([...wanted, place]),
    );
    if (wanted.length === seedsOf(session.match, session.now.species) || !left.length) {
      course.act(wanted);
      return;
    }
    Object.assign(this, { picked: wanted, offered: new Map(left) });
    this.node.replaceChildren(
      button(wanted.length === 1 ? it`Basta una` : it`Bastano due`, () => course.act(wanted), {
        disabled: bound,
      }),
      button(it`Cambia`, () => course.next()),
    );
    this.say(it`Si tocchi un altro territorio, oppure lo stesso.`);
    this.changed();
  }
}
