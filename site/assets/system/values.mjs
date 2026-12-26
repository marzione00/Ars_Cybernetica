// What a name can hold besides a number. Each kind has a letter, by which the functions say what they receive, and an
// amount: the number that is shown when a program shows the whole of it.

/** A set of strings of the same length. */
export class Strings {
  static letter = 's';
  constructor(items, length, more = {}) {
    Object.assign(this, { items, length, ...more });
  }
  get amount() {
    return this.items.length;
  }
}
/**
 * Machines joined by links. places: where each one stands in a drawing, as [column, row]; links: pairs of machines;
 * shielded: those that no card can reach.
 */
export class Network {
  static letter = 'g';
  constructor(places, links, shielded = new Set()) {
    Object.assign(this, { places, links, shielded });
    this.neighbours = places.map(() => []);
    for (const [a, b] of links) {
      this.neighbours[a].push(b);
      this.neighbours[b].push(a);
    }
  }
  get size() {
    return this.places.length;
  }
  get amount() {
    return this.size;
  }
}
/** What a card did in a network: for each machine when it was struck, when it was cleaned and from whom it had it. */
export class Outbreak {
  static letter = 'e';
  constructor(network, { struck, cleaned, from, end }) {
    Object.assign(this, { network, struck, cleaned, from, end });
  }
  get amount() {
    return this.struck.filter(Number.isFinite).length;
  }
}
/** The rules of an office of detectors: how many places, r, the days of trial, the mean life, the threshold, the memory. */
export class Office {
  static letter = 'o';
  constructor(rules) {
    this.rules = rules;
  }
  get amount() {
    return this.rules.n;
  }
}
/** The cards that pass in front of an office: those of the ship, how often, how they change, and the strangers. */
export class Traffic {
  static letter = 'p';
  constructor(passing) {
    this.passing = passing;
  }
  get amount() {
    return this.passing.own.length;
  }
}
/** What an office did, day after day: see service() in office.mjs. */
export class Watch {
  static letter = 'w';
  constructor({ states, alarms, visits }) {
    Object.assign(this, { states, alarms, visits });
  }
  get days() {
    return this.states.length;
  }
  get amount() {
    return this.visits.filter(({ found }) => found).length;
  }
}
const KINDS = [Strings, Network, Outbreak, Office, Traffic, Watch];
/** The letter of a value; that of a number is n. */
export const letterOf = value => KINDS.find(kind => value instanceof kind)?.letter ?? 'n';
