// Who plays against the reader: it tries many moves, lets the pavement go on in thought, and keeps the one that leaves it
// better off. How many it tries, and how far it looks, depends on its skill.
import { CODA, TOUCHED, TURNS, allowed, grown, lead, other } from './rules.mjs';

/** tries: the moves that are weighed; ahead: the generations that are looked at after each; replies: for how many of the
 *  best the answer of the other is thought of. */
export const SKILLS = {
  careless: { tries: 12, ahead: 1, replies: 0 },
  keen: { tries: 700, ahead: 1, replies: 0 },
  farsighted: { tries: 900, ahead: 2, replies: 14 },
};
const ANSWERS = 220; // moves of the other that are weighed for each

/** Free places that may change something: those that touch a stone, or have one two steps away. */
function useful(stones) {
  const near = new Set();
  stones.forEach((one, i) => {
    if (!one) return;
    for (const k of TOUCHED[i]) {
      near.add(k);
      for (const j of TOUCHED[k]) near.add(j);
    }
  });
  return [...near].filter(i => !stones[i]);
}
/** Some moves by chance, of so many stones; and the one that lays nothing. */
function moves(stones, many, tries, random) {
  const places = useful(stones);
  if (!places.length) return [[]];
  if (many === 1) return [[], ...places.map(place => [place])];
  const some = Array.from({ length: tries }, () => [1, 2].map(() => places[random.below(places.length)]));
  return [[], ...some.filter(([a, b]) => a !== b)];
}
/** What a move is worth: the lead after some generations, and what will come next counts less. */
function worth(stones, player, ahead) {
  let [now, sum, weight] = [stones, 0, 1];
  for (let t = 0; t <= ahead; t++) {
    sum += weight * lead(now, player);
    weight /= 2;
    if (t < ahead) now = grown(now);
  }
  return sum;
}
function weighed(stones, player, { many, tries, ahead }, random) {
  return moves(stones, many, tries, random)
    .map(places => {
      const next = stones.slice();
      for (const place of places) next[place] = player;
      const after = grown(next);
      return { places, after, worth: worth(after, player, ahead) + random.share() * 0.01 };
    })
    .sort((a, b) => b.worth - a.worth);
}
/** The places that a rival chooses. */
export function choose(match, skill, random) {
  const { stones, player, move } = match;
  const { tries, ahead, replies } = SKILLS[skill];
  // At the end what counts is what will remain when nobody lays anything any more.
  const last = move >= 2 * TURNS - 2 && replies;
  const best = weighed(stones, player, { many: allowed(match), tries, ahead: last ? CODA : ahead }, random);
  if (!replies || last) return best[0].places;
  const answered = best.slice(0, replies).map(one => {
    const [reply] = weighed(one.after, other(player), { many: 2, tries: ANSWERS, ahead: 1 }, random);
    return { ...one, worth: worth(reply.after, player, 1) };
  });
  return answered.sort((a, b) => b.worth - a.worth)[0].places;
}
