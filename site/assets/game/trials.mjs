// Matches without a reader, to see how often the island is still habitable at the end. The question is that of the book:
// whether a regulation can arise among players who mind only themselves.
import { CARES, choose } from './rivals.mjs';
import { SPECIES } from './rules.mjs';
import { Session } from './session.mjs';

/** Temperatures that make every species slow down when its own effect has gone too far, and the opposite ones. */
export const TASTES = { helpful: [24, 14, 14, 24, 24, 24], harmful: [12, 26, 26, 12, 12, 12] };
/** Everybody minds only itself, except those that are given. */
export const cast = (...prudent) =>
  SPECIES.map(({ name }) => (prudent.includes(name) ? 'prudent' : 'selfish'));

/** A whole match without a reader. */
export function played(options) {
  const session = new Session(options);
  while (session.now) {
    const { kind, species } = session.now;
    if (kind === 'breath') session.breathe();
    else session.decide(choose(session, CARES[session.players[species]]));
  }
  return session;
}
/** The islands that last among many, the mean score of each species, and how often each has more points than the others
 *  on an island that has lasted: a generator, one step for each match. */
export function* trials(count, options) {
  let lasted = 0;
  const [scores, wins] = [SPECIES.map(() => 0), SPECIES.map(() => 0)];
  for (let seed = 1; seed <= count; seed++) {
    const { match } = played({ ...options, seed });
    match.scores.forEach((score, species) => (scores[species] += score));
    if (match.over === 'lasted') {
      lasted += 1;
      wins[match.scores.indexOf(Math.max(...match.scores))] += 1;
    }
    yield { done: seed, lasted, wins, scores: scores.map(sum => sum / seed) };
  }
}
