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
/** The cards that pass in front of an office: those of the island, how often, how they change, and the strangers. */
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
/** Some species of the same kind: how many, how many traits each one has, and on how many others a trait depends. */
export class Species {
  static letter = 'l';
  constructor(count, traits, links) {
    Object.assign(this, { count, traits, links });
  }
  get amount() {
    return this.count;
  }
}
/**
 * The course of two groups of species that adapt to one another: see race() in race.mjs. fitness holds, from the
 * beginning and for each generation, the fitness of every species; moves who has changed, and when; stopped is the
 * generation of the last change if none is possible any more, or null; first is how many species the first group has.
 */
export class Race {
  static letter = 'r';
  constructor({ fitness, moves, stopped, first }) {
    Object.assign(this, { fitness, moves, stopped, first });
  }
  get generations() {
    return this.fitness.length - 1;
  }
  get amount() {
    return this.fitness[0].length;
  }
}
/**
 * The course of an apparatus that looks for its stability: see homeostat.mjs. levels holds, from the beginning and at
 * equal intervals, the deviation of every unit; jumps who has changed its connections, and at what hour.
 */
export class Search {
  static letter = 'h';
  constructor({ levels, jumps, hours }) {
    Object.assign(this, { levels, jumps, hours });
  }
  get amount() {
    return this.levels[0].length;
  }
}
/**
 * The course of a network of lamps: see lamps.mjs. rows holds the state of every lamp at each stroke; twin the same
 * from the stroke «half» on, when one lamp has been touched; cycle after how many strokes the figure repeats, from the
 * stroke «entered» on, or null.
 */
export class Lamps {
  static letter = 'v';
  constructor({ rows, twin, half, cycle, entered }) {
    Object.assign(this, { rows, twin, half, cycle, entered });
  }
  get amount() {
    return this.rows[0].length;
  }
}
/**
 * Planets with random feedbacks: see worlds.mjs. courses holds the temperatures of each one, as long as it is habitable;
 * lived says which have lasted to the end, again which have done so when their history was repeated with other accidents.
 */
export class Worlds {
  static letter = 'm';
  constructor({ courses, lived, again, end }) {
    Object.assign(this, { courses, lived, again, end });
  }
  get amount() {
    return this.courses.length;
  }
}
/**
 * The course of a board of the game of life: see life.mjs. frames holds the living places of each generation; half is the
 * generation at which some have been inverted, or null; cycle after how many generations the figure repeats, from the
 * generation «entered» on, or null.
 */
export class Garden {
  static letter = 'y';
  constructor({ lattice, n, frames, half, cycle, entered }) {
    Object.assign(this, { lattice, n, frames, half, cycle, entered });
  }
  get amount() {
    return this.frames.at(-1).length;
  }
}
/** Flocks that live apart: see populations.mjs. courses holds the animals of each one, year after year, until it is gone. */
export class Flocks {
  static letter = 'f';
  constructor({ courses, room }) {
    Object.assign(this, { courses, room });
  }
  get amount() {
    return this.courses.length;
  }
}
/**
 * An archipelago: see populations.mjs. years holds, for each year, whether each islet is inhabited; barren says which
 * islets can never be.
 */
export class Archipelago {
  static letter = 'i';
  constructor({ years, barren }) {
    Object.assign(this, { years, barren });
  }
  get amount() {
    return this.barren.length;
  }
}
/**
 * Prey and predators that pursue one another from place to place: see communities.mjs. weeks holds, for each week, what
 * there is in each place: 0 nothing, 1 the prey alone, 2 the prey with their predators.
 */
export class Pursuit {
  static letter = 'c';
  constructor({ weeks }) {
    this.weeks = weeks;
  }
  get amount() {
    return this.weeks[0].length;
  }
}
/**
 * Communities whose species act on one another at random: see communities.mjs. all holds each of them, with its links
 * [a, b, hunt], its eigenvalues and whether it is steady; axes the two half-axes of the ellipse in which they gather.
 */
export class Webs {
  static letter = 'k';
  constructor({ size, all, axes }) {
    Object.assign(this, { size, all, axes });
  }
  get amount() {
    return this.all.length;
  }
}
/**
 * An island that is peopled: see assembly.mjs. years holds, for each year, whether each species of the mainland is there;
 * rest is the number at which the arrivals balance the losses.
 */
export class Settling {
  static letter = 'a';
  constructor({ years, rest }) {
    Object.assign(this, { years, rest });
  }
  get amount() {
    return this.years[0].length;
  }
}
/**
 * Equal islands that receive the same species in different orders: see assembly.mjs. islands holds each of them, with its
 * order and with the room of every species after each arrival; ends how many islands end with each community.
 */
export class Orders {
  static letter = 'b';
  constructor({ size, islands, ends }) {
    Object.assign(this, { size, islands, ends });
  }
  get amount() {
    return this.islands.length;
  }
}
const KINDS = [
  Strings,
  Network,
  Outbreak,
  Office,
  Traffic,
  Watch,
  Species,
  Race,
  Search,
  Lamps,
  Worlds,
  Garden,
  Flocks,
  Archipelago,
  Pursuit,
  Webs,
  Settling,
  Orders,
];
/** The letter of a value; that of a number is n. */
export const letterOf = value => KINDS.find(kind => value instanceof kind)?.letter ?? 'n';
