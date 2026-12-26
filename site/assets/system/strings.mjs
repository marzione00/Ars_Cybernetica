// Sets of strings of bits, the matter of an artificial immune system: self, antigens, detectors. A string of up to
// 32 bits is a whole number; the first bit that is written is the highest.
//
// Two rules say when a detector recognises a string:
//   contiguous  at least r bits in a row are equal, in the same places (Percus, Percus and Perelson; Forrest and others)
//   alike       at least m bits are equal, in any place (Darwin I, by Edelman and Reeke)

/** The bits of a string that are used, all set. */
export const full = length => (length === 32 ? 0xffffffff : 2 ** length - 1);
export const written = (value, length) => (value >>> 0).toString(2).padStart(length, '0');

/** Marks where a run of r equal bits begins, from its lowest bit; 0 when there is none. */
export function runs(a, b, length, r) {
  let same = ~(a ^ b) & full(length);
  for (let known = 1; known < r;) {
    const step = Math.min(known, r - known);
    same &= same >>> step;
    known += step;
  }
  return same >>> 0;
}
export const contiguous = (a, b, length, r) => runs(a, b, length, r) !== 0;
const count = value => {
  let v = value - ((value >>> 1) & 0x55555555);
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
  return Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
};
/** How many bits of two strings are equal. */
export const equal = (a, b, length) => count(~(a ^ b) & full(length));

/** So many different strings, chosen at random. */
export function randomStrings(n, length, random) {
  const found = new Set();
  while (found.size < n) found.add((random.bits() & full(length)) >>> 0);
  return [...found];
}
/** The same strings, each with k bits changed in different places. */
export const changed = (items, length, k, random) =>
  items.map(item => {
    const places = new Set();
    while (places.size < k) places.add(random.below(length));
    let value = item;
    for (const place of places) value ^= 1 << place;
    return value >>> 0;
  });

/**
 * Negative selection: candidates are generated at random, and those that recognise a string of self are discarded.
 * It stops when it has n detectors, or after so many attempts.
 */
export function mature(n, self, length, r, random, most) {
  const detectors = [];
  let tries = 0;
  while (detectors.length < n && tries < most) {
    tries++;
    const candidate = (random.bits() & full(length)) >>> 0;
    if (!self.some(item => contiguous(candidate, item, length, r))) detectors.push(candidate);
  }
  return { detectors, tries };
}

/** The exact probability that two random strings have at least r equal bits in a row. */
export function matchProbability(length, r) {
  // open[k]: probability that no run has been found yet and that the last k bits are equal.
  let open = new Array(r).fill(0);
  open[0] = 1;
  let found = 0;
  for (let i = 0; i < length; i++) {
    found += open[r - 1] / 2;
    open = [open.reduce((sum, p) => sum + p, 0) / 2, ...open.slice(0, -1).map(p => p / 2)];
  }
  return found;
}

/**
 * Which windows of r bits belong to at least one possible detector, one that recognises no string of self: the
 * templates of D’haeseleer, Forrest and Helman (1996). windows[i][w] is 1 when the window w, in the place i from the
 * left, can be completed on both sides without meeting a window of self.
 */
function templates(self, length, r) {
  const places = length - r + 1;
  const size = 2 ** r;
  const window = (item, i) => (item >>> (places - 1 - i)) & (size - 1);
  const free = Array.from({ length: places }, (_, i) => {
    const row = new Uint8Array(size).fill(1);
    for (const item of self) row[window(item, i)] = 0;
    return row;
  });
  const [left, right] = [free.map(row => row.slice()), free.map(row => row.slice())];
  const half = size / 2;
  for (let i = 1; i < places; i++)
    for (let w = 0; w < size; w++)
      if (left[i][w] && !left[i - 1][w >>> 1] && !left[i - 1][(w >>> 1) | half]) left[i][w] = 0;
  for (let i = places - 2; i >= 0; i--)
    for (let w = 0; w < size; w++) {
      const next = (w << 1) & (size - 1);
      if (right[i][w] && !right[i + 1][next] && !right[i + 1][next | 1]) right[i][w] = 0;
    }
  return { window, places, windows: left.map((row, i) => row.map((yes, w) => yes & right[i][w])) };
}
/** Says whether a string can be recognised by at least one possible detector. */
export function recognisable(self, length, r) {
  const { window, places, windows } = templates(self, length, r);
  return item => {
    for (let i = 0; i < places; i++) if (windows[i][window(item, i)]) return true;
    return false;
  };
}
/** The strings outside self that no possible detector recognises: all of them are examined. */
export function holes(self, length, r) {
  const own = new Set(self);
  const can = recognisable(self, length, r);
  const out = [];
  for (let item = 0; item < 2 ** length; item++) if (!own.has(item) && !can(item)) out.push(item);
  return out;
}
