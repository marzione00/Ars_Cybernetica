// The atlas of the rules of the game of life on hexagons: node tools/atlas.mjs writes site/assets/life/rules.json.
// There are 8,192 rules in which nothing is born from nothing: births beside one to six neighbours, stays beside none to
// six. Each of them starts from the same three random boards, 64 by 64, closed on themselves, and is followed until it
// repeats, or for six thousand generations. It takes a quarter of an hour; the calculation is made on 32 places at a time.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { generator } from '../site/assets/system/random.mjs';

export const SIDE = 64;
export const LIMIT = 6000; // generations
export const SOUPS = [1, 2, 3]; // the seeds of the three boards
export const SOWN = 0.4;
const HALF = 32;
const WORDS = (SIDE * SIDE) / HALF;

/** Bits are places: two words for each row, the first column in the lowest bit of the first. */
export function soup(seed) {
  const random = generator(seed);
  const board = new Uint32Array(WORDS);
  for (let i = 0; i < SIDE * SIDE; i++) if (random.share() < SOWN) board[i >> 5] |= 1 << (i & 31);
  return board;
}
/** The six neighbours are added bit by bit: b0, b1 and b2 are the digits of their number. */
function step(from, to, births, stays) {
  for (let y = 0; y < SIDE; y++) {
    const [u, c, d] = [((y + SIDE - 1) % SIDE) * 2, y * 2, ((y + 1) % SIDE) * 2];
    for (let k = 0; k < 2; k++) {
      const [up, here, down] = [from[u + k], from[c + k], from[d + k]];
      const [upO, hereO, downO] = [from[u + 1 - k], from[c + 1 - k], from[d + 1 - k]];
      const left = (here << 1) | (hereO >>> 31);
      const right = (here >>> 1) | (hereO << 31);
      const above = y & 1 ? (up >>> 1) | (upO << 31) : (up << 1) | (upO >>> 31);
      const below = y & 1 ? (down >>> 1) | (downO << 31) : (down << 1) | (downO >>> 31);
      const s1 = left ^ right ^ up;
      const c1 = (left & right) | (up & (left ^ right));
      const s2 = down ^ above ^ below;
      const c2 = (down & above) | (below & (down ^ above));
      const carry = s1 & s2;
      const [b0, b1, b2] = [s1 ^ s2, c1 ^ c2 ^ carry, (c1 & c2) | (carry & (c1 ^ c2))];
      let out = 0;
      for (let n = 0; n < 7; n++) {
        const wanted = ((births >> n) & 1 ? ~here : 0) | ((stays >> n) & 1 ? here : 0);
        if (wanted) out |= wanted & (n & 1 ? b0 : ~b0) & (n & 2 ? b1 : ~b1) & (n & 4 ? b2 : ~b2);
      }
      to[c + k] = out;
    }
  }
}
const same = (a, b) => a.every((v, i) => v === b[i]);
const ones = board => {
  let sum = 0;
  for (let v of board) for (; v; v &= v - 1) sum++;
  return sum;
};
/** The course of a rule from a board: since when it repeats (LIMIT if it does not), every how many generations (0), the
 *  living places at the end, and the share of the places that change at every generation. */
export function followed(births, stays, start) {
  let [now, next] = [start.slice(), new Uint32Array(WORDS)];
  const go = () => {
    step(now, next, births, stays);
    [now, next] = [next, now];
  };
  let [mark, power, long, found] = [now.slice(), 1, 0, false];
  for (let t = 0; t < LIMIT && !found; t++) {
    go();
    long++;
    found = same(now, mark);
    if (!found && long === power) [mark, power, long] = [now.slice(), power * 2, 0];
  }
  const living = ones(now);
  let moved = 0;
  for (let i = 0; i < 8; i++) {
    const before = now.slice();
    go();
    moved += ones(now.map((v, k) => v ^ before[k])) / 8;
  }
  if (!found) return { when: LIMIT, period: 0, living, moved };
  // The first state that returns: two courses, one ahead of the other by a period, until they meet.
  let [a, b, spare] = [start.slice(), start.slice(), new Uint32Array(WORDS)];
  const advance = board => {
    step(board, spare, births, stays);
    const old = board;
    const made = spare;
    spare = old;
    return made;
  };
  for (let i = 0; i < long; i++) b = advance(b);
  let when = 0;
  for (; !same(a, b); when++) [a, b] = [advance(a), advance(b)];
  return { when, period: long, living, moved };
}
function atlas() {
  const starts = SOUPS.map(soup);
  const out = { when: [], period: [], share: [], moved: [] };
  const thousandth = list =>
    Math.round((list.reduce((sum, v) => sum + v, 0) * 1000) / list.length / SIDE ** 2);
  for (let rule = 0; rule < 8192; rule++) {
    const courses = starts.map(start => followed((rule >> 7) << 1, rule & 127, start));
    const [, when] = courses.map(one => one.when).sort((a, b) => a - b);
    out.when.push(when);
    out.period.push(when === LIMIT ? 0 : Math.max(...courses.map(one => one.period)));
    out.share.push(thousandth(courses.map(one => one.living)));
    out.moved.push(thousandth(courses.map(one => one.moved)));
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = new URL('../site/assets/life/rules.json', import.meta.url);
  writeFileSync(file, JSON.stringify(atlas()) + '\n');
}
