// Where each colony stands in its territory. A territory has six posts; a colony keeps its own as long as it lives, so
// that on the board only what has changed moves.
import { LANDS, MANY, PLACES, ROOM, colonies } from './rules.mjs';

/** The posts of the island: for each place a list of { species, born, dead } or null. born and dead are instants; dead
 *  is null for who lives. */
export const deserted = () => PLACES.map(() => Array(ROOM).fill(null));

/** Brings the posts in agreement with a match. It gives the posts that have changed: { place, post, species, born }. */
export function settle(posts, match, now) {
  const changes = [];
  const lives = (one, species) => one?.species === species && one.dead === null;
  const each = action => {
    for (const place of LANDS)
      for (let species = 0; species < MANY; species++) {
        const here = posts[place].filter(one => lives(one, species)).length;
        action(place, species, colonies(match, place, species) - here);
      }
  };
  // Those who go away leave their posts before the others arrive.
  each((place, species, more) => {
    for (; more < 0; more++) {
      const post = posts[place].findLastIndex(one => lives(one, species));
      posts[place][post] = { ...posts[place][post], dead: now };
      changes.push({ place, post, species, born: false });
    }
  });
  each((place, species, more) => {
    for (; more > 0; more--) {
      const list = posts[place];
      const free = list.indexOf(null);
      const post = free < 0 ? list.findIndex(one => one.dead !== null) : free;
      list[post] = { species, born: now, dead: null };
      changes.push({ place, post, species, born: true });
    }
  });
  return changes;
}
/** Frees the posts of those who have disappeared; it says whether something is still changing. */
export function cleared(posts, now, lasts) {
  let changing = false;
  for (const list of posts)
    list.forEach((one, post) => {
      if (one?.dead !== null && one && now - one.dead >= lasts) list[post] = null;
      else if (one && now - (one.dead ?? one.born) < lasts) changing = true;
    });
  return changing;
}
