// The clearing of a challenge or of a duel: the places around a middle that can live, as far as a shore that is the same in
// every direction. What is outside stays empty, so that an answer is worth the same on every screen.
import { steps, straight } from '../system/forms.mjs';

/** How far each place of a board is from a middle, in steps. */
export function distances({ lattice, wide, high }, middle) {
  const at = i => straight(lattice, [i % wide, Math.floor(i / wide)]);
  const here = at(middle);
  return Uint16Array.from({ length: wide * high }, (_, i) => steps(lattice, at(i), here));
}
/** The smallest board on which a clearing fits, with its open places and its middle. */
export function clearing(lattice, room) {
  const wide = 2 * room + 3;
  const high = wide + 1; // the rows of hexagons must be even
  const middle = (high >> 1) * wide + room + 1;
  const far = distances({ lattice, wide, high }, middle);
  return { wide, high, middle, far, open: Uint8Array.from(far, steps => Number(steps <= room)) };
}

/** What the ground of a clearing says of its places. lit: they must be reached; shut: nothing may reach them; free: here the
 *  reader may lay something. */
export const SIGNS = ['lit', 'shut', 'free'];
