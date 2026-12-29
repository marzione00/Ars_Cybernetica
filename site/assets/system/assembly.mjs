// How the species of an island come together. An island that receives the species of a mainland and loses its own, after
// MacArthur and Wilson (1963), and equal islands that receive the same species in different orders, after Drake (1991).
import { Orders, Settling } from './values.mjs';

/** The years for which an island is followed. */
export const YEARS = 100;
/** The years over which its species are averaged, and after which its newcomers are counted. */
const LATE = 50;
/**
 * An island in front of a mainland with «pool» species. Every year each of those that are absent arrives with probability
 * «reach», and each of those that are present disappears with probability «loss». At the beginning there are none.
 */
export function settling({ pool, reach, loss }, random) {
  let here = Array(pool).fill(false);
  const years = [here];
  for (let year = 1; year <= YEARS; year++) {
    here = here.map(present => random.share() < (present ? loss : reach) !== present);
    years.push(here);
  }
  return new Settling({ years, rest: reach + loss ? (pool * reach) / (reach + loss) : 0 });
}
const countOf = here => here.filter(Boolean).length;
/** How many species there are, year by year. */
export const counts = ({ years }) => years.map(countOf);
/** How many species there are, on average in the last years. */
export const richness = value =>
  counts(value)
    .slice(-LATE)
    .reduce((sum, count) => sum + count, 0) / LATE;
/** Of the species of the last year, the share that was absent some time before. */
export function newcomers({ years }) {
  const [before, now] = [years.at(-1 - LATE), years.at(-1)];
  return countOf(now) ? now.filter((present, i) => present && !before[i]).length / countOf(now) : 0;
}

export const ISLANDS = 24; // equal, each with an order of its own
const ROUNDS = 3; // times that every species tries to enter
const WAIT = 40; // steps between an arrival and the next one
const REST = 800; // steps after the last arrival, for the species that are slowly giving way
/** The steps of an island that so many species try to reach. */
export const stepsFor = size => ROUNDS * WAIT * size + REST;
const PACE = 0.5; // of a step, in the time that a species alone takes to grow
const FEW = 0.02; // what arrives, as a share of the room that a species alone would fill
const GONE = 0.01; // below which a species is lost

/** The damage that each species does to each other one: to itself it does one. */
function harms(size, strength, random) {
  const harm = Array.from({ length: size }, () => Array(size).fill(1));
  for (let a = 0; a < size; a++)
    for (let b = a + 1; b < size; b++) harm[a][b] = harm[b][a] = strength * (0.5 + random.share());
  return harm;
}
/** One step of the competition, all species together. */
function compete(room, harm) {
  const growth = room.map((own, a) => (own ? 1 - harm[a].reduce((sum, h, b) => sum + h * room[b], 0) : 0));
  return room.map((own, a) => {
    const next = own * Math.exp(PACE * growth[a]);
    return next < GONE ? 0 : next;
  });
}
function shuffled(size, random) {
  const order = Array.from({ length: size }, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    const j = random.below(i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
/** One island: what fills it before the first arrival and after each of them. */
function history(harm, random) {
  const order = shuffled(harm.length, random);
  let room = Array(harm.length).fill(0);
  const stages = [room];
  for (let turn = 0; turn < ROUNDS * order.length; turn++) {
    const one = order[turn % order.length];
    room = room.map((own, i) => (i === one ? own || FEW : own));
    const last = turn === ROUNDS * order.length - 1;
    for (let step = 0; step < WAIT + (last ? REST : 0); step++) room = compete(room, harm);
    stages.push(room);
  }
  return { order, stages };
}
const nameOf = room => room.map((own, i) => (own ? i : '')).join(' ');
/** The different communities of a moment, as names, with the islands that have each of them. */
export function kinds(islands, stage) {
  const found = new Map();
  for (const island of islands) {
    const name = nameOf(island.stages.at(stage));
    found.set(name, [...(found.get(name) ?? []), island]);
  }
  return found;
}
/** Equal islands that receive the same species, each in an order of its own; those that end alike are side by side. */
export function orders({ size, strength }, random) {
  const harm = harms(size, strength, random);
  const islands = Array.from({ length: ISLANDS }, () => history(harm, random));
  const groups = [...kinds(islands, -1).values()].sort((a, b) => b.length - a.length);
  return new Orders({ size, islands: groups.flat(), ends: groups.map(group => group.length) });
}
/** How many species there are on an island at the end, on average. */
export const company = ({ islands }) =>
  islands.reduce((sum, { stages }) => sum + countOf(stages.at(-1)), 0) / islands.length;
