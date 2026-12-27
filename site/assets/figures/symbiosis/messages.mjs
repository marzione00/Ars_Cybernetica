// Eigen’s messages: how long one may be before its copying errors destroy it, a ring of messages that help one another,
// and the same ring on a sheet where each helps only its neighbours.
import { generator } from '../../system/random.mjs';

/** The longest message that selection preserves, when a letter is copied wrongly once in `one` letters and a faulty copy
 *  is `ahead` times slower than a good one. */
export const longest = (one, ahead) => one * Math.log(ahead);

// ---- A ring of three messages, in a vessel where everything is mixed; the fourth takes the help and gives none
const SPEEDS = [1, 0.95, 0.9, 0.95];
/** The shares of the three messages and of the parasite, moment after moment. */
export function vessel({ help, favour, start = [0.33, 0.33, 0.33, 0.01], time = 120, step = 0.05 }) {
  let shares = start;
  const list = [];
  for (let i = 0; i * step <= time; i++) {
    if (i % 10 === 0) list.push(shares);
    const [a, b, c] = shares;
    const pace = [help * c, help * a, help * b, favour * a].map((gift, k) => SPEEDS[k] + gift);
    const mean = pace.reduce((sum, one, k) => sum + one * shares[k], 0);
    shares = shares.map((share, k) => share + step * share * (pace[k] - mean));
  }
  return list;
}

// ---- The ring on a sheet
export const MESSAGES = 6;
export const [WIDE, HIGH] = [120, 80];
const PARASITE = MESSAGES + 1;
const [HELP, FAVOUR] = [100, 120]; // how much a neighbour’s help is worth, against 1 for a message alone
const [IDLE, DECAY, STIR] = [11, 0.2, 0.3]; // the weight of an empty place, the messages that perish, the exchanges
const NEAR = 6;

/** The six neighbours of every place, in rows shifted by a half; the sheet closes on itself. */
const NEIGHBOURS = Int32Array.from({ length: WIDE * HIGH * NEAR }, (_, i) => {
  const place = Math.floor(i / NEAR);
  const [x, y] = [place % WIDE, Math.floor(place / WIDE)];
  const odd = y % 2;
  const [dx, dy] = [
    [-1, 0],
    [1, 0],
    [odd - 1, -1],
    [odd, -1],
    [odd - 1, 1],
    [odd, 1],
  ][i % NEAR];
  return ((y + dy + HIGH) % HIGH) * WIDE + ((x + dx + WIDE) % WIDE);
});

/** A sheet with the six messages at random: step() makes a moment pass, invade() lets the parasite in. */
export class Leaf {
  constructor(seed) {
    this.random = generator(seed);
    this.places = Uint8Array.from({ length: WIDE * HIGH }, () =>
      this.random.share() < 0.7 ? 1 + this.random.below(MESSAGES) : 0,
    );
    this.after = new Uint8Array(WIDE * HIGH);
  }
  /** Who takes an empty place: each neighbour in proportion to its pace, or nobody. */
  heir(near) {
    let sum = IDLE;
    const weights = near.map((one, i) => {
      if (!one) return 0;
      const helper = one === PARASITE ? 1 : one === 1 ? MESSAGES : one - 1;
      const helpers = near.filter((other, j) => j !== i && other === helper).length;
      const weight = 1 + helpers * (one === PARASITE ? FAVOUR : HELP);
      sum += weight;
      return weight;
    });
    let left = this.random.share() * sum;
    return near.find((_, i) => (left -= weights[i]) < 0) ?? 0;
  }
  /** mixed: everybody meets everybody, as in a vessel that is stirred. */
  step(mixed = false) {
    const { random, places, after } = this;
    const near = new Array(NEAR);
    for (let i = 0; i < places.length; i++) {
      if (places[i]) {
        after[i] = random.share() < DECAY ? 0 : places[i];
        continue;
      }
      for (let k = 0; k < NEAR; k++)
        near[k] = places[mixed ? random.below(places.length) : NEIGHBOURS[i * NEAR + k]];
      after[i] = this.heir(near);
    }
    for (let k = 0; k < places.length * STIR; k++) {
      const i = random.below(places.length);
      const j = NEIGHBOURS[i * NEAR + random.below(NEAR)];
      [after[i], after[j]] = [after[j], after[i]];
    }
    [this.places, this.after] = [after, places];
  }
  /** The parasite occupies a disc in the middle of the sheet. */
  invade(radius = 6) {
    this.places.forEach((_, i) => {
      const [x, y] = [(i % WIDE) - WIDE / 2, (Math.floor(i / WIDE) - HIGH / 2) * 0.866];
      if (x * x + y * y < radius * radius) this.places[i] = PARASITE;
    });
  }
  /** How many places each one has: nobody, the messages, the parasite. */
  count() {
    const list = new Array(PARASITE + 1).fill(0);
    for (const one of this.places) list[one]++;
    return list;
  }
}
