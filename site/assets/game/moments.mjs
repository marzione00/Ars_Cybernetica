// The moments of a match that deserve to be announced: what the end of a turn has changed for good, or almost.
import { measureOf } from './goals.mjs';
import { MANY, total, warmth } from './rules.mjs';

const [COLD, HOT] = [6, 33]; // degrees that are close to the limits of life
const falls = (value, limit, before, after) => value(before) > limit && value(after) <= limit;
const rises = (value, limit, before, after) => value(before) < limit && value(after) >= limit;

/** What has happened between two situations: a list of { kind, species }, the most important first. */
export function moments(before, after) {
  const { law } = after;
  const found = [];
  for (let species = 0; species < MANY; species++)
    if (total(before, species) && !total(after, species)) found.push({ kind: 'gone', species });
  if (law.iron && falls(({ iron }) => iron, 0.01, before, after)) found.push({ kind: 'iron' });
  const air = measureOf(law, 'air');
  if (air && rises(({ air }) => air.oxygen, air[0], before, after)) found.push({ kind: 'air' });
  if (law.ice && before.iced !== after.iced) found.push({ kind: after.iced ? 'ice' : 'thaw' });
  if (!law.ice && falls(warmth, COLD, before, after)) found.push({ kind: 'cold' });
  if (rises(warmth, HOT, before, after)) found.push({ kind: 'hot' });
  return found;
}
