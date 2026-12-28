// The duel: the game of life on squares with stones of two colours. A place is born with the colour that has more of its
// three parents. Each of the two lays some stones in turn, and after every move a generation passes; at the end the
// pavement goes on by itself for a while, and only what has lasted is counted.
import { clearing } from '../life/clearing.mjs';
import { disc, straight } from '../system/forms.mjs';
import { Board } from '../system/life.mjs';
import { generator } from '../system/random.mjs';

export const LATTICE = 'square';
export const ROOM = 7;
export const TURNS = 10; // of each player
const STONES = 2; // that may be laid in a move
export const CODA = 10; // generations after the last move
const [BEFORE, AFTER] = [6, 2]; // stones of each at the beginning, and the steps within which they lie
const APART = 4; // from the middle of the clearing to that of a player

const { wide, high, middle, open } = clearing(LATTICE, ROOM);
const { near } = new Board(LATTICE, wide, high, undefined, open);
const AROUND = near.length / open.length;
/** The places of the clearing, and their points from its middle. */
export const PLACES = [...open.keys()].filter(i => open[i]);
const at = place => straight(LATTICE, [place % wide, Math.floor(place / wide)]);
const [MX, MY] = at(middle);
export const POINTS = PLACES.map(at).map(([x, y]) => [x - MX, y - MY]);
const indexOf = new Map(PLACES.map((place, i) => [place, i]));
/** For each place of the list, those that touch it. */
export const TOUCHED = PLACES.map(place =>
  [...near.subarray(place * AROUND, (place + 1) * AROUND)].filter(i => open[i]).map(i => indexOf.get(i)),
);
const named = new Map(POINTS.map((point, i) => [String(point), i]));

/** The next generation of a pavement: for each place 0, or the player, 1 or 2, to whom the stone belongs. */
export function grown(stones) {
  const next = new Uint8Array(stones.length);
  for (let i = 0; i < stones.length; i++) {
    let [first, second] = [0, 0];
    for (const k of TOUCHED[i])
      if (stones[k] === 1) first++;
      else if (stones[k]) second++;
    const sum = first + second;
    if (stones[i]) next[i] = sum === 2 || sum === 3 ? stones[i] : 0;
    else if (sum === 3) next[i] = first > second ? 1 : 2;
  }
  return next;
}
export const countOf = (stones, player) => stones.reduce((sum, one) => sum + (one === player), 0);
export const other = player => 3 - player;
/** How many more stones a player has than the other. */
export const lead = (stones, player) => countOf(stones, player) - countOf(stones, other(player));

/** A beginning drawn by chance: what the first has, the second has after half a turn of the pavement. */
export function begun(seed) {
  const random = generator(seed);
  for (;;) {
    const stones = new Uint8Array(PLACES.length);
    const places = disc(AFTER, LATTICE);
    for (let i = 0; i < BEFORE; i++) {
      const [[x, y]] = places.splice(random.below(places.length), 1);
      stones[named.get(String([x - APART, y]))] = 1;
      stones[named.get(String([APART - x, -y]))] = 2;
    }
    // Each of them must still have something after some generations without hands.
    let later = stones;
    for (let t = 0; t < 4; t++) later = grown(later);
    if (countOf(later, 1) >= 4)
      return { stones, player: 1, move: 0, coda: 0, history: [stones], over: false };
  }
}
/** Whether a place is free, for the player whose turn it is. */
export const free = ({ stones }, place) => !stones[place];
/** How many stones may be laid in the present move. Whoever moves last has only one: without this limit the last word would
 *  be worth too much, as hundreds of matches without readers have shown. */
export const allowed = ({ move }) => (move === 2 * TURNS - 1 ? 1 : STONES);
/** The match after some stones have been laid, no more than are allowed, and a generation has passed. */
export function played(match, places) {
  const stones = match.stones.slice();
  for (const place of places.slice(0, allowed(match))) if (!stones[place]) stones[place] = match.player;
  return passed({ ...match, stones, player: other(match.player), move: match.move + 1 });
}
/** The match after a generation without hands. */
export const left = match => passed({ ...match, coda: match.coda + 1 });
function passed(match) {
  const stones = grown(match.stones);
  const lost = [1, 2].some(player => !countOf(stones, player));
  const over = lost || (match.move === 2 * TURNS && match.coda === CODA);
  return { ...match, stones, history: [...match.history, stones], over };
}
/** Whether nobody can lay anything any more, and the pavement goes on by itself. */
export const closing = ({ move, over }) => !over && move === 2 * TURNS;
/** Who has won a match that is over: 1, 2, or 0 if they are equal. */
export const winner = ({ stones }) => {
  const by = lead(stones, 1);
  return by > 0 ? 1 : by < 0 ? 2 : 0;
};
