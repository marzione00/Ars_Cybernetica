// The experiments that the reader has completed, kept by the browser. What is read is not trusted: only names that exist
// come back.
import { recall, remember } from '../common/memory.mjs';
import { EXPERIMENTS } from './experiments.mjs';

const KEPT = 'esperimenti';

export function completed() {
  const kept = recall(KEPT);
  return EXPERIMENTS.map(({ name }) => name).filter(name => Array.isArray(kept) && kept.includes(name));
}
export const complete = name => remember(KEPT, [...new Set([...completed(), name])]);
