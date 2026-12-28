// A match as it is played: first the species book their actions, one at a time, who has fewer points before the others;
// then the actions are carried out in the order of the track, and at last the island breathes. Everything that has been
// decided is written down, so that a match can be taken back, resumed and told again.
import { breathe } from './breath.mjs';
import { lawOf } from './laws.mjs';
import { ACTIONS, EACH, TRACK, allows, move } from './moves.mjs';
import { acquired, offers } from './mutations.mjs';
import { SPECIES, begin, total, warmth } from './rules.mjs';

export const PLAYERS = ['selfish', 'prudent', 'envious', 'person'];

export class Session {
  /** players: for each species one of PLAYERS; skill: how well those play who are not a person, one of SKILLS in
   *  rivals.mjs; best: the preferred temperatures, for the trials; scenario: its name among SCENARIOS, for a match with
   *  laws, players and a skill of its own, which depend on the level. */
  constructor({ seed, rules, players, skill = 'keen', best, scenario, level } = {}) {
    const law = lawOf(scenario, level);
    const match = begin({ seed: seed ?? law.seed, rules, best, law });
    // log: what has been decided; who: by whom; events: what has followed, for whoever tells the match.
    Object.assign(this, {
      ...{ seed: match.seed, scenario, level, match, first: match },
      players: law.players ?? players ?? SPECIES.map(() => 'selfish'),
      skill: law.skill ?? skill,
      ...{ log: [], who: [], events: [] },
    });
    this.records = [this.record()];
    this.open();
  }
  record() {
    const { match } = this;
    const living = SPECIES.map((_, species) => total(match, species));
    return {
      warmth: warmth(match),
      air: match.air,
      iron: match.iron,
      living,
      sick: match.sick,
      ash: match.ash,
    };
  }
  /** The beginning of a turn: an empty track, and the order in which the species choose. */
  open() {
    const { scores, lots, law, turn } = this.match;
    this.order = lots.filter(one => law.present.includes(one)).sort((a, b) => scores[a] - scores[b]);
    this.evolving = law.mutations?.includes(turn) ? [...this.order] : [];
    this.track = Object.fromEntries(ACTIONS.map(action => [action, []]));
    this.waiting = Array.from({ length: EACH }, () => this.order).flat();
    this.queue = null;
  }
  booked(species) {
    return ACTIONS.flatMap(action => this.track[action].filter(one => one === species).map(() => action));
  }
  /** What comes now: { kind: 'evolve', species }, { kind: 'book', species }, { kind: 'act', species, action }, { kind: 'breath' }, or null. */
  get now() {
    if (this.match.over) return null;
    if (this.evolving.length) return { kind: 'evolve', species: this.evolving[0] };
    if (this.waiting.length) return { kind: 'book', species: this.waiting[0] };
    return this.queue.length ? { kind: 'act', ...this.queue[0] } : { kind: 'breath' };
  }
  /** The actions that still have a free place: the track has more of them than there are actions to be booked. */
  get bookable() {
    return ACTIONS.filter(action => this.track[action].length < TRACK[action]);
  }
  /** The mutations that are offered now. */
  get offers() {
    return offers(this.match, this.evolving[0]);
  }
  /** Whether what is proposed can be decided now. */
  accepts(choice) {
    const { now } = this;
    if (now?.kind === 'evolve') return this.offers.includes(choice);
    if (now?.kind === 'book') return this.bookable.includes(choice);
    return now?.kind === 'act' && (choice === null || allows(this.match, now.species, now.action, choice));
  }
  /** Decides what comes now: a mutation, an action to be booked, or what the action is applied to; null gives it up. */
  decide(choice) {
    const { kind, species, action } = this.now;
    this.log.push(choice);
    this.who.push(species);
    if (kind === 'evolve') {
      this.evolving.shift();
      this.match = acquired(this.match, species, choice);
      this.events.push({ kind, species, to: choice, match: this.match });
      return;
    }
    if (kind === 'book') {
      this.track[choice].push(species);
      this.waiting.shift();
      if (!this.waiting.length)
        this.queue = ACTIONS.flatMap(one => this.track[one].map(who => ({ species: who, action: one })));
      return;
    }
    this.queue.shift();
    if (choice !== null) this.match = move(this.match, species, action, choice);
    this.events.push({ kind, species, action, to: choice, match: this.match });
  }
  /** The end of the turn. */
  breathe() {
    const { turn, eruptions } = this.match;
    this.match = breathe(this.match);
    this.events.push({ kind: 'breath', eruption: eruptions[turn], match: this.match });
    this.records.push(this.record());
    if (!this.match.over) this.open();
  }
  /** A copy that goes its own way, for who wants to see how the match could go on. omens: what the volcano and the sea
   *  will do, as far as it can be imagined. */
  fork(omens) {
    const { track, waiting, queue, evolving, match } = this;
    return Object.assign(Object.create(Session.prototype), this, {
      track: Object.fromEntries(Object.entries(track).map(([action, taken]) => [action, [...taken]])),
      waiting: [...waiting],
      queue: queue && [...queue],
      evolving: [...evolving],
      match: { ...match, eruptions: omens },
      ...{ log: [], who: [], events: [], records: [] },
    });
  }
  /** What the browser keeps. */
  get kept() {
    const { seed, players, skill, scenario, level, log, match } = this;
    return { seed, players, skill, scenario, level, log, rules: match.rules };
  }
  /** Takes the match back to when a number of things had been decided. */
  back(count) {
    return replayed({ ...this.kept, log: this.log.slice(0, count) });
  }
}
/** A match from what was written down, up to the last decision, or null if something in it is not allowed. */
export function replayed({ log, ...options }) {
  const session = new Session(options);
  for (const choice of log) {
    while (session.now?.kind === 'breath') session.breathe();
    if (!session.accepts(choice)) return null;
    session.decide(choice);
  }
  return session;
}
