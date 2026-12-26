// A generator that always gives the same numbers for the same seed, so that a program can be repeated. It is unfit for
// any use in cryptography.
export function generator(seed) {
  let state = (seed * 0x9e3779b1) >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return (value ^ (value >>> 14)) >>> 0;
  };
  return {
    /** 32 random bits. */
    bits: next,
    /** A whole number from 0 up to n, excluded. */
    below: n => Math.floor((next() / 2 ** 32) * n),
    /** A number from 0 up to 1, excluded. */
    share: () => next() / 2 ** 32,
  };
}
