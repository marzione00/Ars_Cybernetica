// The numbers of a chapter: what its benches give, and whether the text quotes them.
import assert from 'node:assert/strict';
import { blocksOf } from '../../site/assets/chapters/read.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { run, samples, summary } from '../../site/assets/system/run.mjs';
import { manuscript, source } from './manuscripts.mjs';

/** The tools for a file: params is an object with other values for the parameters. */
export function quoted(file) {
  const benches = blocksOf(manuscript('it', file), 'bench');
  const program = name => compile(benches.find(one => one.name === name).text);
  const given = params => new Map(Object.entries(params));
  const many = (name, params, times) =>
    samples(program(name), { params: given(params), times, work: Infinity });
  return {
    /** The values shown by the first sample. */
    shown: (name, params = {}) =>
      run(program(name), { params: given(params) }).shown.map(({ value }) => value),
    /** The states of the first sample, one frame after the other. */
    frames: (name, params = {}) => run(program(name), { params: given(params) }).frames,
    /** For each value its mean, its least and its greatest. */
    means: (name, params = {}, times = 30) => summary(many(name, params, times)),
    /** The values of every sample. */
    all: (name, params = {}, times = 30) =>
      many(name, params, times).map(list => list.map(({ value }) => value)),
    /** The Italian text contains these words. */
    says(...words) {
      const text = source('it', file);
      for (const one of words) assert.ok(text.includes(one), one);
    },
  };
}
export const rounded = (value, digits = 0) => Math.round(value * 10 ** digits) / 10 ** digits;
