// Who plays against the reader: each looks one turn ahead and chooses what suits it. A prudent one also counts how far
// the temperature is from the middle.
import { SPECIES, close, fitness, move, owned, suited, targets, warmth } from './rules.mjs';

/** The moves that a species considers. */
function* moves(match, species) {
  yield { action: 'rest' };
  const away = warmth(match) - match.best[species];
  if (Math.abs(away) > 1) yield { action: 'adapt', toward: away };
  const worth = place => suited(match, species, place);
  for (const action of ['spread', 'contend', 'join']) {
    const places = targets(match, species, action).sort((a, b) => worth(b) - worth(a));
    if (places.length) yield { action, places: places.slice(0, 2) };
  }
}
/** What a species chooses. care: how much it minds the temperature of all, zero for a selfish one. */
export function choose(match, species, care = 0) {
  let [best, value] = [null, -Infinity];
  for (const one of moves(match, species)) {
    const after = close(move(match, species, one), null);
    const lives = after.over === 'frozen' || after.over === 'burnt' ? -5 : 0;
    const own = owned(after, species).reduce((sum, place) => sum + suited(after, species, place), 0);
    const worth = own + lives + fitness(after, species) - care * Math.abs(warmth(after) - 20);
    if (worth > value) [best, value] = [one, worth];
  }
  return best;
}
/** A match without a reader. cares: the care of each species. */
export function match(start, cares = SPECIES.map(() => 0)) {
  let now = start;
  while (!now.over) {
    SPECIES.forEach((_, i) => {
      const species = (i + now.turn) % SPECIES.length;
      now = move(now, species, choose(now, species, cares[species]));
    });
    now = close(now);
  }
  return now;
}
