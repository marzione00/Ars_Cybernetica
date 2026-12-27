// The comparisons of numbers that every test uses.
import assert from 'node:assert/strict';

/** Two numbers differ by no more than an error. */
export const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
export const mean = list => list.reduce((sum, value) => sum + value, 0) / (list.length || 1);
/** The value that stands in the middle of a list. */
export const middle = list => list.toSorted((a, b) => a - b)[Math.floor(list.length / 2)];
