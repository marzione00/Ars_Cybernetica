// What is measured on the island beside the numbers of the year: means over some years, whether a number has stopped, the
// green around the nests, the goats on the crags.
import { CRAG } from './land.mjs';
import { LICHEN } from './species.mjs';

/** The mean of something over the last years; what(year): a number of the page of a year. back: how many years ago. */
export function mean(world, years, what, back = 0) {
  const end = world.years.length - back;
  const list = world.years.slice(Math.max(0, end - years), end);
  return list.reduce((sum, year) => sum + what(year), 0) / Math.max(1, list.length);
}
/** How many of a species there are on the page of a year. */
export const of =
  name =>
  ({ counts }) =>
    counts[name];
/** Whether a number is the same, within a part of itself, as so many years before. */
export function still(world, years, what, part = 0.06) {
  if (world.years.length < 2 * years) return false;
  const [now, before] = [mean(world, years, what), mean(world, years, what, years)];
  return Math.abs(now - before) <= part * before;
}
/** The green cover of the places around the nests, and of all the others. */
export function colony({ nests, land, plant, mass }) {
  const inside = new Set(nests);
  for (const k of nests)
    for (let side = 0; side < 6; side++) {
      const there = land.near[k * 6 + side];
      if (there >= 0 && land.kind[there] < 2) inside.add(there);
    }
  const cover = places =>
    places.reduce((sum, k) => sum + (plant[k] > LICHEN ? mass[k] : 0), 0) / Math.max(1, places.length);
  return { inside: cover([...inside]), outside: cover(land.grown.filter(k => !inside.has(k))) };
}
export const onCrags = ({ goats, land }) =>
  goats.filter(({ k }) => land.kind[k] === CRAG).length / Math.max(1, goats.length);
