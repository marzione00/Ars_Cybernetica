// An office whose detectors come and go: the life cycle of ARTIS, by Hofmeyr and Forrest (2000), counted in days.
//
// A new detector is on trial for some days, and is discarded if it recognises a card that passes. Then it is on duty,
// for a time that depends on chance. It raises an alarm when the cards that it recognises in one day are at least as
// many as the threshold, and somebody goes to see. If the card belongs to the island the detector is replaced. If it is a
// stranger, the detector that recognised it best can be kept: it no longer dies, and one card is enough for it. When the
// places of memory are all taken, the one that has served least recently gives its own up.
import { contiguous, full } from './strings.mjs';
import { Watch } from './values.mjs';

export const TRIAL = 0;
export const DUTY = 1;
export const MEMORY = 2;

/** How many events take place when their mean is known: the law of Poisson. */
function events(mean, random) {
  let count = 0;
  // A long mean is divided, because the exponential of a great number is too small to be written.
  for (let left = mean; left > 0; left -= 20) {
    const limit = Math.exp(-Math.min(20, left));
    for (let product = random.share(); product > limit; product *= random.share()) count++;
  }
  return count;
}
/** The longest run of equal bits: the detector that has the longest recognises a card best. */
function longest(a, b, length) {
  let r = 0;
  while (r < length && contiguous(a, b, length, r + 1)) r++;
  return r;
}

class Service {
  /**
   * rules: { n, r, trial, life, threshold, places }, where places is how many detectors can be kept as memory.
   * traffic: { own, length, copies, renewal, visits: [{ cards, rate, copies }] }.
   */
  constructor(rules, traffic, random) {
    Object.assign(this, { rules, traffic, random, day: 0, alarms: [], visits: [], states: [] });
    this.own = [...traffic.own];
    this.staff = Array.from({ length: rules.n }, () => this.candidate());
  }
  recognises(receptor, card) {
    return contiguous(receptor, card, this.traffic.length, this.rules.r);
  }
  card() {
    return (this.random.bits() & full(this.traffic.length)) >>> 0;
  }
  /** A detector that begins its trial, with the places of the own cards that it recognises. */
  candidate(from = this.day) {
    const receptor = this.card();
    const knows = [];
    this.own.forEach((card, i) => this.recognises(receptor, card) && knows.push(i));
    return { receptor, knows, state: TRIAL, from, used: from };
  }
  /** Some cards of the island are replaced by others, which no detector has ever met. */
  renew() {
    const { renewal } = this.traffic;
    if (!renewal) return;
    this.own.forEach((_, i) => {
      if (this.random.share() >= renewal) return;
      this.own[i] = this.card();
      for (const detector of this.staff) {
        detector.knows = detector.knows.filter(place => place !== i);
        if (this.recognises(detector.receptor, this.own[i])) detector.knows.push(i);
      }
    });
  }
  /** The strangers that arrive today, each one in at least one copy. */
  arrivals() {
    return this.traffic.visits.flatMap(({ cards, rate, copies }, source) =>
      Array.from({ length: events(rate, this.random) }, () => ({
        day: this.day,
        source,
        card: cards[this.random.below(cards.length)],
        copies: 1 + events(copies - 1, this.random),
        found: false,
        remembered: false,
      })),
    );
  }
  /** One day of a detector: gives the one that will be in its place tomorrow. */
  serve(detector, i, passed, today) {
    const { trial, life, threshold } = this.rules;
    const own = detector.knows.reduce((sum, place) => sum + passed[place], 0);
    const met = today.filter(({ card }) => this.recognises(detector.receptor, card));
    const count = met.reduce((sum, { copies }) => sum + copies, own);
    if (detector.state === TRIAL) {
      if (count) return this.candidate(this.day + 1);
      return this.day - detector.from + 1 >= trial ? { ...detector, state: DUTY } : detector;
    }
    if (count >= (detector.state === MEMORY ? 1 : threshold)) {
      this.alarms.push({ day: this.day, place: i, own: !met.length });
      if (!met.length) return this.candidate(this.day + 1);
      for (const visit of met) visit.found = true;
      if (detector.state === MEMORY) {
        for (const visit of met) visit.remembered = true;
        return { ...detector, used: this.day };
      }
      this.awake.push({ detector, met });
      return detector;
    }
    if (detector.state === DUTY && this.random.share() < 1 / life) return this.candidate(this.day + 1);
    return detector;
  }
  /** The best of the detectors that have found a stranger is kept, unless the stranger was already remembered. */
  keep(today) {
    if (!this.rules.places) return;
    for (const visit of today) {
      if (!visit.found || visit.remembered) continue;
      const ways = this.awake.filter(({ detector, met }) => detector.state === DUTY && met.includes(visit));
      const fit = ways.map(({ detector }) => longest(detector.receptor, visit.card, this.traffic.length));
      const best = ways[fit.indexOf(Math.max(...fit))];
      if (!best) continue;
      Object.assign(best.detector, { state: MEMORY, used: this.day });
      this.release();
    }
  }
  release() {
    const kept = this.staff.filter(({ state }) => state === MEMORY);
    if (kept.length <= this.rules.places) return;
    const oldest = kept.reduce((a, b) => (b.used < a.used ? b : a));
    this.staff[this.staff.indexOf(oldest)] = this.candidate(this.day + 1);
  }
  pass() {
    this.states.push(Uint8Array.from(this.staff, ({ state }) => state));
    this.renew();
    const passed = this.own.map(() => events(this.traffic.copies, this.random));
    const today = this.arrivals();
    this.awake = [];
    this.staff = this.staff.map((detector, i) => this.serve(detector, i, passed, today));
    this.keep(today);
    this.visits.push(...today);
    this.day++;
  }
}
/**
 * The service of an office for so many days: { states, alarms, visits }. states holds, for each day, the state of every
 * place; alarms the day, the place and whether the card belonged to the island; visits the strangers that have arrived,
 * found or not, and whether a memory recognised them.
 */
export function service(rules, traffic, days, random) {
  const office = new Service(rules, traffic, random);
  while (office.day < days) office.pass();
  const { states, alarms, visits } = office;
  return new Watch({ states, alarms, visits });
}
/** How many places are in a state on a day. */
export const inState = (states, state) => states.reduce((sum, one) => sum + (one === state), 0);
