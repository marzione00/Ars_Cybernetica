// What a reader can foresee before deciding: what an action would bring at the end of the turn if the others stood still,
// and how a colony would live in a territory that is offered.
import { awaited, fate } from './breath.mjs';
import { move } from './moves.mjs';
import { best } from './rivals.mjs';
import { colonies, lives, total, vigour, warmth } from './rules.mjs';

/** For each action that can be booked, the best that it can do: { more: colonies, warmth }, or null where it can do
 *  nothing. What the species has already booked is counted as done. */
export function forecast(session) {
  const { match, now, bookable } = session;
  const { species } = now;
  const before = session.booked(species).reduce((so, one) => best(so, species, one, 0).after, match);
  return Object.fromEntries(
    bookable.map(action => {
      const { to, after } = best(before, species, action, 0);
      if (to === null) return [action, null];
      const next = awaited(after);
      return [action, { more: total(next, species) - total(match, species), warmth: warmth(next) }];
    }),
  );
}
/** How the species would live in a territory after an action there: 1 flourishes, 0 resists, -1 suffers. */
export function prospect(match, species, action, place) {
  const after = move(match, species, action, action === 'spread' ? [place] : place);
  if (!colonies(after, place, species)) return -1;
  return fate(vigour(after, species, place, lives(after)[species]), after, species);
}
