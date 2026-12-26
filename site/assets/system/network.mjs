// Networks of machines that exchange cards. Every network stands on the same rows of places, so that the drawings of two
// of them can be compared: only the links change.
import { Network } from './values.mjs';

const WIDE = 1.6; // the width of the drawing, for a height of one

/** The places of n machines, in rows. */
function rows(n) {
  const columns = Math.ceil(Math.sqrt(n * WIDE));
  return Array.from({ length: n }, (_, i) => [i % columns, Math.floor(i / columns)]);
}
const nameOf = (a, b) => (a < b ? `${a} ${b}` : `${b} ${a}`);

/** Each machine is linked with those beside it, above and below. */
export function grid(n) {
  const places = rows(n);
  const columns = Math.ceil(Math.sqrt(n * WIDE));
  const links = [];
  for (let i = 0; i < n; i++) {
    if ((i + 1) % columns && i + 1 < n) links.push([i, i + 1]);
    if (i + columns < n) links.push([i, i + columns]);
  }
  return new Network(places, links);
}
/** A link between two machines chosen at random that were not linked yet; «taken» holds the names of the links. */
function chance(n, taken, random) {
  for (;;) {
    const [a, b] = [random.below(n), random.below(n)];
    if (a === b || taken.has(nameOf(a, b))) continue;
    taken.add(nameOf(a, b));
    return [a, b];
  }
}
/** So many links between machines chosen at random: k for each machine, on average. */
export function web(n, k, random) {
  const taken = new Set();
  const links = Array.from({ length: Math.round((n * k) / 2) }, () => chance(n, taken, random));
  return new Network(rows(n), links);
}
/** Each link, with probability p, is taken away and put between two machines chosen at random. */
export function rewired({ places, links, shielded }, p, random) {
  const taken = new Set(links.map(([a, b]) => nameOf(a, b)));
  const moved = links.map(link => (random.share() < p ? chance(places.length, taken, random) : link));
  return new Network(places, moved, shielded);
}
/**
 * A network that has grown one machine at a time. Each new one makes m links, and chooses a machine the more easily the
 * more links it already has (Barabási and Albert, 1999): a few machines end up with a great many.
 */
export function hubs(n, m, random) {
  const ends = []; // each machine appears once for each of its links
  const links = [];
  const join = (a, b) => {
    links.push([a, b]);
    ends.push(a, b);
  };
  for (let a = 0; a <= m; a++) for (let b = 0; b < a; b++) join(a, b);
  for (let a = m + 1; a < n; a++) {
    const chosen = new Set();
    while (chosen.size < m) chosen.add(ends[random.below(ends.length)]);
    for (const b of chosen) join(a, b);
  }
  // The oldest machines, which have most links, are scattered over the drawing.
  const places = rows(n);
  for (let i = n - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [places[i], places[j]] = [places[j], places[i]];
  }
  return new Network(places, links);
}
/** The machines in the order in which they are protected: by chance, or from the one with most links. */
function order({ size, neighbours }, byLinks, random) {
  const list = Array.from({ length: size }, (_, i) => ({ i, chance: random.share() }));
  const links = ({ i }) => (byLinks ? neighbours[i].length : 0);
  return list.sort((a, b) => links(b) - links(a) || a.chance - b.chance).map(({ i }) => i);
}
/** The same network, where a share of the machines can no longer be struck. */
export function shield(network, share, byLinks, random) {
  const { places, links, shielded, size } = network;
  const more = order(network, byLinks, random).slice(0, Math.round(share * size));
  return new Network(places, links, new Set([...shielded, ...more]));
}
/** The mean number of links of a machine. */
export const degree = ({ links, size }) => (2 * links.length) / size;
/**
 * How many other links has, on average, a machine that is reached along a link. It counts the ends that lead to a machine
 * without a shield: along those that lead to a shielded one the card goes no further.
 */
export function onward({ links, neighbours, shielded }) {
  let sum = 0;
  for (const link of links) for (const end of link) if (!shielded.has(end)) sum += neighbours[end].length - 1;
  return links.length ? sum / (2 * links.length) : 0;
}
