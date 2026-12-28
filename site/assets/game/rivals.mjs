// Who plays without a reader. Each species looks at the end of the turn and chooses what suits it best; a prudent one also
// minds how far the common temperature is from the middle. Who has more skill imagines how the match would go on after
// each choice, and who has less is sometimes content with the second best.
import { generator } from '../system/random.mjs';
import { breathe } from './breath.mjs';
import { SHIFT, move, seedsOf, targets } from './moves.mjs';
import { acquired } from './mutations.mjs';
import { colonies, lives, total, vigour, warmth } from './rules.mjs';

const MIDDLE = 20; // degrees
const FUTURE = 3; // colonies that a full vigour is worth
const LOOKED = 4; // places that are compared before choosing the ground to be changed
/** How much each player minds the common temperature. A person passes from here only to restrain a species. */
const CARES = { selfish: 0, prudent: 1, envious: 0, person: 0 };
/** How much it counts for a player that the best of the others has fewer points. */
const ENVY = { selfish: 0.4, prudent: 0.2, envious: 1, person: 0 };
/** The skills: the turns that are imagined, and how often the second best is good enough. */
export const SKILLS = {
  careless: { turns: 0, slips: 0.35 },
  keen: { turns: 0, slips: 0 },
  farsighted: { turns: 3, slips: 0 },
};
const LOST = 60; // points that an island which is lost takes away from who imagines it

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
  const many = seedsOf(match, species);
  const found = ordered(match, species, free).slice(0, many + 1);
  if (!found.length) return [];
  // The best places, or the last of them left for the next one.
  return found.length <= many ? [found] : [found.slice(0, many), [...found.slice(0, many - 1), found[many]]];
}
/** The best way of carrying out an action: { to, value, after }; to is null where there is none. */
export function best(match, species, action, care) {
  let found = { to: null, value: -Infinity, after: match };
  for (const to of considered(match, species, action)) {
    const after = move(match, species, action, to);
    const value = worth(after, species, care);
    if (value > found.value) found = { to, value, after };
  }
  return found;
}
/** The choices that come now with what each is worth at the end of the turn. */
function weighed(session) {
  const { match, now, players } = session;
  const { kind, species, action } = now;
  const care = CARES[players[species]];
  if (kind === 'act') {
    const values = considered(match, species, action).map(to => [
      worth(move(match, species, action, to), species, care),
      to,
    ]);
    return values.length ? values : [[0, null]];
  }
  if (kind === 'evolve')
    return session.offers.map(one => [worth(acquired(match, species, one), species, care), one]);
  // It imagines having already done what it has booked.
  const before = session.booked(species).reduce((now, one) => best(now, species, one, care).after, match);
  return session.bookable.map(one => [best(before, species, one, care).value, one]);
}
/** What a species chooses that looks only at the end of the turn. */
const nearest = session => weighed(session).reduce((a, b) => (b[0] > a[0] ? b : a))[1];
const SIGNS = ['quiet', 'quiet', 'gas', 'ash'];
/** What a species chooses after imagining each choice, with everybody going on without looking far. */
function imagined(session, turns) {
  const { match, now, players, log } = session;
  const { species } = now;
  const options = weighed(session)
    .sort((a, b) => b[0] - a[0])
    .slice(0, 6)
    .map(([, one]) => one);
  if (options.length < 2) return options[0];
  const random = generator(match.seed * 131 + log.length);
  const omens = match.eruptions.map((sign, turn) =>
    turn <= match.turn && match.law.signs ? sign : SIGNS[random.below(SIGNS.length)],
  );
  const end = match.turn + turns;
  let [found, most] = [null, -Infinity];
  for (const one of options) {
    const course = session.fork(omens);
    course.decide(one);
    while (course.now && course.match.turn < end)
      if (course.now.kind === 'breath') course.breathe();
      else course.decide(nearest(course));
    const { scores, over } = course.match;
    const others = Math.max(...scores.filter((_, other) => other !== species));
    const value =
      scores[species] +
      2 * total(course.match, species) -
      ENVY[players[species]] * others -
      (over && over !== 'lasted' ? LOST : 0);
    if (value > most) [found, most] = [one, value];
  }
  return found;
}
/** What a species that plays by itself decides: a mutation, the action to be booked, or what an action is applied to. */
export function choose(session) {
  const { turns, slips } = SKILLS[session.skill];
  // A mutation is for the rest of the match, and everybody thinks about it.
  if (session.now.kind === 'evolve') return imagined(session, Math.max(2, turns));
  if (turns) return imagined(session, turns);
  if (slips && generator(session.seed * 17 + session.log.length).share() < slips) {
    const [first, second] = weighed(session).sort((a, b) => b[0] - a[0]);
    return (second ?? first)[1];
  }
  return nearest(session);
}
/** Carries out what comes now, when no person is needed: a species decides, or the island breathes. */
export function proceed(session) {
  if (session.now.kind === 'breath') session.breathe();
  else session.decide(choose(session));
}
