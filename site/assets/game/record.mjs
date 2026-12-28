// The seals that a reader has won, kept by the browser: for each scenario and each level, the best match until now. What is
// read is not trusted: only the numbers of seals that a match can give come back.
import { recall, remember } from '../common/memory.mjs';
import { LEVELS, SCENARIOS } from './laws.mjs';

const KEPT = 'sigilli';
export const MOST = 3; // seals of a match
const sound = value => Number.isInteger(value) && value > 0 && value <= MOST;

/** The seals of every scenario: { faint: { clement: 2 }, … }. */
export function record() {
  const kept = recall(KEPT);
  return Object.fromEntries(
    SCENARIOS.map(name => {
      const own = kept && Object.hasOwn(kept, name) ? kept[name] : null;
      const levels = LEVELS.filter(level => own && Object.hasOwn(own, level) && sound(own[level]));
      return [name, Object.fromEntries(levels.map(level => [level, own[level]]))];
    }),
  );
}
/** The best of a scenario: its seals, and the hardest level at which they have been won. */
export const bestOf = won => {
  const most = Math.max(0, ...Object.values(won));
  return { seals: most, level: most ? LEVELS.findLast(level => won[level] === most) : null };
};
/** Writes down how a match has ended. */
export function won(scenario, level, seals) {
  const all = record();
  if (!seals || seals <= (all[scenario][level] ?? 0)) return;
  all[scenario][level] = seals;
  remember(KEPT, all);
}
