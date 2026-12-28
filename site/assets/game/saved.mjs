// The match that the browser keeps, so that it can be resumed. It is read with distrust: only a match in which every
// decision was allowed comes back.
import { recall, remember } from '../common/memory.mjs';
import { LEVELS, SCENARIOS } from './laws.mjs';
import { SKILLS } from './rivals.mjs';
import { SPECIES } from './rules.mjs';
import { PLAYERS, replayed } from './session.mjs';

const KEPT = 'partita';
const LONGEST = 400; // decisions: more than a match can have

/** Whether a name is one of a list, or is missing. */
const one = (list, name) => name === undefined || list.includes(name);
/** The session that was kept, or null. */
export function resumed() {
  const { seed, players, skill, scenario, level, rules, log } = recall(KEPT) ?? {};
  const named =
    one(Object.keys(SKILLS), skill) && one(Object.keys(SCENARIOS), scenario) && one(LEVELS, level);
  const sound =
    named &&
    Number.isSafeInteger(seed) &&
    Array.isArray(players) &&
    players.length === SPECIES.length &&
    players.every(one => PLAYERS.includes(one)) &&
    [rules?.clouds, rules?.viruses].every(one => typeof one === 'boolean') &&
    Array.isArray(log) &&
    log.length <= LONGEST;
  if (!sound) return null;
  const { clouds, viruses } = rules;
  return replayed({ seed, players, skill, scenario, level, rules: { clouds, viruses }, log });
}
/** Keeps a match, or forgets it when it has ended. */
export const keep = session => remember(KEPT, session.match.over ? null : session.kept);
