// The moments of a match that deserve to be announced: what the end of a turn has changed for good, or almost.
import { MANY, total, warmth } from './rules.mjs';

const [COLD, HOT] = [6, 33]; // degrees that are close to the limits of life
const passes = (value, limit, before, after) => value(before) > limit && value(after) <= limit;

/** What has happened between two situations: a list of { kind, species }, the most important first. */
export function moments(before, after) {
  const { law } = after;
  const found = [];
  for (let species = 0; species < MANY; species++)
    if (total(before, species) && !total(after, species)) found.push({ kind: 'gone', species });
  if (law.iron && passes(({ iron }) => iron, 0.01, before, after)) found.push({ kind: 'iron' });
  if (law.breathable && passes(({ air }) => -air.oxygen, -law.breathable, before, after))
    found.push({ kind: 'air' });
  if (passes(warmth, COLD, before, after)) found.push({ kind: 'cold' });
  if (passes(match => -warmth(match), -HOT, before, after)) found.push({ kind: 'hot' });
  return found;
}
