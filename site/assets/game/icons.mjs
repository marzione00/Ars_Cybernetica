// The small figures of the species, for the track, the lists and the flat board. Their colour is that of the class.
import { svg } from '../common/dom.mjs';
import { SPECIES } from './rules.mjs';

const dot = (cx, cy, r) => svg('circle', { cx, cy, r });
const FIGURES = {
  viridia: () => [dot(13, 19, 7), dot(23, 21, 5.5), dot(20, 11.5, 5), dot(10, 9, 3)],
  anhela: () => [
    svg('path', {
      class: 'open',
      d: 'M17 30c-3-6 2-8 0-13M17 17C12 15 7 12 6 6M17 17c-3-4-5-8-4-13M17 17c0-5 1-9 3-13M17 17c4-2 8-5 10-10M17 17c5 0 9-2 12-5',
    }),
  ],
  fermenta: () => [
    svg('path', { d: 'M4 27a12 11 0 0 1 24 0z' }),
    dot(12, 11, 2.6),
    dot(19, 7, 2),
    dot(22, 12, 1.6),
  ],
  messoria: () => [
    svg('path', { d: 'm16 3 3.5 9.2 9.5-.2-7.6 6.2L24.5 28 16 22.3 7.5 28l3.1-9.8L3 12l9.5.2z' }),
  ],
  textoria: () => [svg('path', { d: 'M3 17a13 11 0 0 1 26 0q-13 3-26 0zM13.5 17h5l1 12h-7z' })],
  nubilia: () => [
    svg('path', { d: 'M5 16a11 10 0 0 1 22 0q-11 3-22 0z' }),
    svg('path', { class: 'open', d: 'M9 18q-2 6 1 11M14 19q2 6-1 11M19 19q-2 6 1 11M23 18q2 6-1 10' }),
  ],
};
const figure = species =>
  svg('g', { class: `being ${SPECIES[species].name}` }, FIGURES[SPECIES[species].name]());
/** The figure of a species, wide a number of pixels. */
export const icon = (species, wide = 26) =>
  svg(
    'svg',
    { class: 'icon', viewBox: '0 0 32 32', width: wide, height: wide, 'aria-hidden': 'true' },
    figure(species),
  );
/** The same figure inside a larger drawing. */
export const inset = (species, x, y, wide) =>
  svg('svg', { viewBox: '0 0 32 32', x, y, width: wide, height: wide }, figure(species));
