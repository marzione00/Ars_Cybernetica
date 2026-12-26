// How many times a card can be written again, when every version that has been seen is remembered.
//
// Some positions may change, the others are what the card is for. A memory recognises a card that has r equal positions
// in a row with one of the versions that it keeps. The writer tries the versions in random order, and uses those that
// no memory recognises, until none is left.
import { contiguous, full } from './strings.mjs';

/** Under the window of r positions that has the fewest free ones, no more than two to that number can pass. */
export function mostVersions(free, length, r) {
  let least = r;
  for (let start = 0; start + r <= length; start++) {
    let count = 0;
    for (let i = start; i < start + r; i++) count += (free >>> i) & 1;
    least = Math.min(least, count);
  }
  return 2 ** least;
}
/** The number whose bits fall, in order, on the bits of a mask: the way to run through every version. */
function scattered(value, places) {
  let out = 0;
  places.forEach((place, i) => (out |= ((value >>> i) & 1) << place));
  return out;
}
function shuffled(n, random) {
  const order = Uint32Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
/** The versions that follow one another, from the first; «free» marks with 1 the positions that may change. */
export function versions(free, length, r, random) {
  const places = Array.from({ length }, (_, i) => i).filter(i => (free >>> i) & 1);
  const fixed = random.bits() & full(length) & ~free;
  const most = mostVersions(free, length, r);
  const used = [];
  for (const value of shuffled(2 ** places.length, random)) {
    const card = (fixed | scattered(value, places)) >>> 0;
    if (!used.some(one => contiguous(one, card, length, r))) used.push(card);
    if (used.length === most) break;
  }
  return used;
}
