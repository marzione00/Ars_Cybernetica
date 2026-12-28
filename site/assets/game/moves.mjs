// What a species may do in a turn. The actions are carried out in this order, and each has a few places on the track.
import { has } from './mutations.mjs';
import { LANDS, MANY, NEAR, SPECIES, colonies, homes, linked, lives, roomIn, vigour } from './rules.mjs';

export const TRACK = { rest: 3, adapt: 2, join: 1, till: 2, contend: 2, spread: 3 };
export const ACTIONS = Object.keys(TRACK);
export const [EACH, SHIFT] = [2, 3]; // actions for each species, degrees of an adaptation
/** The colonies that a species spreads. */
export const seedsOf = (match, species) => (has(match, species, 'bloom') ? 3 : 2);

/** The one that lives worst among the others in a place, if it lives worse than the species. */
export function rival(match, species, place, life = lives(match)) {
  let [found, least] = [null, vigour(match, species, place, life[species])];
  for (let other = 0; other < MANY; other++) {
    if (other === species || other === match.unions[species] || !colonies(match, place, other)) continue;
    if (has(match, other, 'anchor')) continue;
    const lived = vigour(match, other, place, life[other]);
    if (lived < least) [found, least] = [other, lived];
  }
  return found;
}
/** What an action can be applied to: places; for a union, species; for an adaptation, degrees. */
const TARGETS = {
  rest: () => [],
  adapt: () => [-SHIFT, SHIFT],
  join(match, species) {
    if (match.unions[species] !== null) return [];
    const mine = homes(match, species);
    return [...SPECIES.keys()].filter(
      other =>
        linked(species, other) &&
        match.unions[other] === null &&
        mine.some(place => colonies(match, place, other)),
    );
  },
  till: (match, species) =>
    homes(match, species).filter(place => match.grounds[place] !== SPECIES[species].ground),
  contend(match, species) {
    const life = lives(match);
    return homes(match, species).filter(place => rival(match, species, place, life) !== null);
  },
  spread(match, species) {
    if (has(match, species, 'drift')) return LANDS.filter(place => roomIn(match, place) > 0);
    const reached = new Set(homes(match, species).flatMap(place => [place, ...NEAR[place]]));
    if (['flagellum', 'roaming'].some(one => has(match, species, one)))
      for (const place of [...reached]) for (const next of NEAR[place]) reached.add(next);
    return LANDS.filter(place => reached.has(place) && roomIn(match, place) > 0);
  },
};
export const targets = (match, species, action) => TARGETS[action](match, species);

const changed = (list, index, value) => list.with(index, value);
/** What an action does; to: what it is applied to. Whether it is allowed is told by allows(). */
const EFFECTS = {
  rest: (match, species) => ({ resting: changed(match.resting, species, true) }),
  adapt: (match, species, to) => ({ best: changed(match.best, species, match.best[species] + to) }),
  join: (match, species, to) => ({ unions: changed(changed(match.unions, species, to), to, species) }),
  till(match, species, to) {
    const grounds = changed(match.grounds, to, SPECIES[species].ground);
    if (!has(match, species, 'roots') || !roomIn(match, to)) return { grounds };
    const living = match.living.slice();
    living[to * MANY + species] += 1;
    return { grounds, living };
  },
  contend(match, species, to) {
    const other = rival(match, species, to);
    const living = match.living.slice();
    living[to * MANY + other] -= 1;
    living[to * MANY + species] += 1;
    return { living };
  },
  spread(match, species, to) {
    const living = match.living.slice();
    for (const place of to) living[place * MANY + species] += 1;
    if (!has(match, species, 'builder')) return { living };
    return { living, grounds: changed(match.grounds, to[0], SPECIES[species].ground) };
  },
};
export const move = (match, species, action, to) => ({ ...match, ...EFFECTS[action](match, species, to) });

/** Whether a species may do something: for what comes from outside, such as a match kept by the browser. */
export function allows(match, species, action, to) {
  if (action === 'rest') return to === true;
  const free = new Set(targets(match, species, action));
  if (action === 'adapt') return Number.isInteger(to) && to !== 0 && Math.abs(to) <= SHIFT;
  if (action !== 'spread') return free.has(to);
  if (!Array.isArray(to) || !to.length || to.length > seedsOf(match, species)) return false;
  return to.every(
    (place, i) =>
      free.has(place) && to.slice(0, i).filter(one => one === place).length < roomIn(match, place),
  );
}
