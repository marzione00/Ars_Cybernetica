// Species that adapt on landscapes that are coupled: the NKC model of Kauffman (The Origins of Order, chapter 6).
//
// A species has N traits, each of which is 0 or 1. What a trait contributes to the fitness depends on the trait itself,
// on K others of the same species and on C traits of each of the other species, in a way that is fixed at random once
// and for all. In every generation one species, in turn, tries the change of a trait and keeps it if its own fitness
// grows. The race stops when no species has a better change left: the analogue of a Nash equilibrium.
import { full } from './strings.mjs';
import { Race } from './values.mjs';

const IDLE = 8; // turns of all the species without a change, before looking whether the race has stopped

/** A number between 0 and 1 that depends only on what it receives: the table of the contributions, never written down. */
class Digest {
  constructor(first) {
    this.state = first;
  }
  take(part) {
    let h = Math.imul(this.state ^ part, 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    this.state = h ^ (h >>> 16);
    return this;
  }
  get share() {
    return (this.state >>> 0) / 2 ** 32;
  }
}
/** So many different traits among N, as the bits of a number; «own» is never among them. */
function traits(count, N, random, own = -1) {
  let mask = 0;
  for (let left = count; left;) {
    const place = random.below(N);
    if (place === own || (mask >>> place) & 1) continue;
    mask |= 1 << place;
    left--;
  }
  return mask;
}
const each = (n, make) => Array.from({ length: n }, (_, i) => make(i));

/** Who depends on whom, and the fitness that follows. «links» holds the K of every species. */
class Landscapes {
  constructor({ N, links, C }, random) {
    this.N = N;
    this.key = random.bits();
    const others = links.map((_, b) => b);
    this.inside = links.map(K => each(N, i => traits(K, N, random, i) | (1 << i)));
    this.outside = links.map((_, a) =>
      each(N, () => others.filter(b => b !== a).map(b => [b, traits(C, N, random)])),
    );
  }
  /** The fitness that the species a would have with some traits, among the others as they are. */
  fitness(a, own, all) {
    let sum = 0;
    for (let i = 0; i < this.N; i++) {
      const digest = new Digest(this.key)
        .take(a)
        .take(i)
        .take(own & this.inside[a][i]);
      for (const [b, mask] of this.outside[a][i]) digest.take(all[b] & mask);
      sum += digest.share;
    }
    return sum / this.N;
  }
  /** Whether no species can grow by the change of one trait. */
  settled(all) {
    return all.every((own, a) => {
      const now = this.fitness(a, own, all);
      return !each(this.N, i => own ^ (1 << i)).some(other => this.fitness(a, other, all) > now);
    });
  }
}
/**
 * The race of some species for so many generations. links holds the K of each one, N their number of traits, C the
 * traits of another species that weigh on each trait; the first species, as many as «first», make a group. See Race in
 * values.mjs for what it gives.
 */
export function race({ N, links, C }, generations, random, first = 1) {
  const lands = new Landscapes({ N, links, C }, random);
  const all = links.map(() => random.bits() & full(N));
  const heights = () => all.map((own, a) => lands.fitness(a, own, all));
  const fitness = [heights()];
  const moves = [];
  let [stopped, watched] = [null, false];
  for (let t = 1; t <= generations; t++) {
    const now = fitness.at(-1);
    const a = (t - 1) % links.length;
    const next = all[a] ^ (1 << random.below(N));
    const better = stopped === null && lands.fitness(a, next, all) > now[a];
    if (better) {
      all[a] = next;
      moves.push({ t, species: a });
      watched = false;
    } else if (!watched && t - (moves.at(-1)?.t ?? 0) >= IDLE * links.length) {
      watched = true; // nothing has changed since then: looking once is enough
      if (lands.settled(all)) stopped = moves.at(-1)?.t ?? 0;
    }
    fitness.push(better ? heights() : now);
  }
  return new Race({ fitness, moves, stopped, first });
}
