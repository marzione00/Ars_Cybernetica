// Matches without a reader, to see how often the island is still habitable at the end. The question is that of the book:
// whether a regulation can arise among players who mind only themselves.
import { SPECIES, begin } from './rules.mjs';
import { match } from './rivals.mjs';

const only = species => SPECIES.map((_, i) => (i === species ? 1 : 0));
/** The kinds of players that are compared: the care of each species. */
export const KINDS = {
  selfish: SPECIES.map(() => 0),
  algae: only(0),
  breathers: only(1),
  prudent: SPECIES.map(() => 1),
};
/** Temperatures that make every species slow down when its own effect has gone too far, and the opposite ones. */
export const TASTES = { helpful: [24, 14, 14, 24], harmful: [12, 26, 26, 12] };

/** The islands that last among many, and the mean score of each species: a generator, one step for each match. */
export function* trials(cares, count, best) {
  let lasted = 0;
  const scores = SPECIES.map(() => 0);
  for (let seed = 1; seed <= count; seed++) {
    const end = match(begin({ seed, best }), cares);
    lasted += end.over === 'lasted';
    end.scores.forEach((score, i) => (scores[i] += score / count));
    yield { done: seed, lasted, scores };
  }
}
