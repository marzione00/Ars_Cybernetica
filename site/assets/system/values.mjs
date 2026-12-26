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
const KINDS = [Strings, Network, Outbreak];
/** The letter of a value; that of a number is n. */
export const letterOf = value => KINDS.find(kind => value instanceof kind)?.letter ?? 'n';
