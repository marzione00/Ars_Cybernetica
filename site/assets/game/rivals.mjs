// Who plays without a reader. Each species looks at the end of the turn and chooses what suits it best; a prudent one also
// minds how far the common temperature is from the middle.
import { breathe } from './breath.mjs';
import { SHIFT, move, targets } from './moves.mjs';
import { colonies, lives, total, vigour, warmth } from './rules.mjs';

const MIDDLE = 20; // degrees
const FUTURE = 3; // colonies that a full vigour is worth
const LOOKED = 4; // places that are compared before choosing the ground to be changed
/** How much each player minds the common temperature. A person passes from here only to restrain a species. */
const CARES = { selfish: 0, prudent: 1, person: 0 };

/** What a situation is worth for a species: its colonies at the end of the turn, how it will live then, and the climate. */
function worth(match, species, care) {
  const next = breathe(match, null);
  const life = lives(next)[species];
  return total(next, species) + FUTURE * life - care * Math.abs(warmth(next) - MIDDLE);
}
/** The places where it would be better to spread, the best first; a crowd attracts viruses. */
function ordered(match, species, places) {
  const life = lives(match)[species];
  const value = place => vigour(match, species, place, life) - 0.04 * colonies(match, place, species);
  return places
    .map(place => [value(place), place])
    .sort((a, b) => b[0] - a[0])
    .map(([, place]) => place);
}
/** What a species considers for an action. */
function considered(match, species, action) {
  if (action === 'rest') return [true];
  if (action === 'adapt') {
    const away = Math.round(warmth(match) - match.best[species]);
    return away ? [Math.max(-SHIFT, Math.min(SHIFT, away))] : [];
  }
  const free = targets(match, species, action);
  if (action === 'till') return free.slice(0, LOOKED);
  if (action !== 'spread') return free;
  const [first, second, third] = ordered(match, species, free);
  if (first === undefined) return [];
  if (second === undefined) return [[first]];
  return third === undefined
    ? [[first, second]]
    : [
        [first, second],
        [first, third],
      ];
}
/** The best way of carrying out an action: { to, value, after }; to is null where there is none. */
function best(match, species, action, care) {
  let found = { to: null, value: -Infinity, after: match };
  for (const to of considered(match, species, action)) {
    const after = move(match, species, action, to);
    const value = worth(after, species, care);
    if (value > found.value) found = { to, value, after };
  }
  return found;
}
/** What a species that plays by itself decides: the action to be booked, or what an action is applied to. */
export function choose(session) {
  const { kind, species, action } = session.now;
  const care = CARES[session.players[species]];
  if (kind === 'act') return best(session.match, species, action, care).to;
  // It imagines having already done what it has booked.
  const before = session
    .booked(species)
    .reduce((match, one) => best(match, species, one, care).after, session.match);
  let [choice, value] = [null, -Infinity];
  for (const one of session.bookable) {
    const found = best(before, species, one, care);
    if (found.value > value || choice === null) [choice, value] = [one, found.value];
  }
  return choice;
}
/** Carries out what comes now, when no person is needed: a species decides, or the island breathes. */
export function proceed(session) {
  if (session.now.kind === 'breath') session.breathe();
  else session.decide(choose(session));
}
