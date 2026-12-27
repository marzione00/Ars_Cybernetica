// The board: the hexagons of the island, the volcano in the middle, who lives where. A place that can be chosen is a
// button, for the mouse and for the keyboard.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { PLACES, VOLCANO } from './rules.mjs';
import { GROUND_NAMES, PEOPLE } from './words.mjs';

const SIDE = 34;
const CENTRES = PLACES.map(([q, r]) => [SIDE * 1.5 * q, SIDE * Math.sqrt(3) * (r + q / 2)]);
const corners = side =>
  Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI * i) / 3;
    return `${side * Math.cos(angle)} ${side * Math.sin(angle)}`;
  }).join('L');
const hexagon = side => `M${corners(side)}Z`;

// The marks of the grounds, small, at the foot of the hexagon.
const MARKS = {
  water: 'M-9 21q3 -4 6 0t6 0t6 0',
  meadow: 'M-8 24v-6M-3 24v-9M2 24v-6M7 24v-8',
  mud: 'M-9 20h7M0 23h8M-5 25h4',
  stone: 'M-9 24l4 -7l4 7zM1 24l4 -5l4 5z',
};
// The figures of the species: a green cell, a worm, a rod with its bubbles, a star with short arms.
const FIGURES = [
  () => [
    svg('circle', { r: 9 }),
    svg('circle', { class: 'inner', r: 2.4, cx: -3, cy: -2 }),
    svg('circle', { class: 'inner', r: 2.4, cx: 3, cy: 3 }),
  ],
  () => [
    svg('path', { class: 'open', d: 'M-10 4q5 -12 10 -2t10 -4' }),
    svg('circle', { class: 'inner', r: 2, cx: 9, cy: -3 }),
  ],
  () => [
    svg('rect', { x: -9, y: -4, width: 18, height: 9, rx: 4.5 }),
    svg('circle', { class: 'open', r: 2, cx: -3, cy: -8 }),
    svg('circle', { class: 'open', r: 2.6, cx: 4, cy: -10 }),
  ],
  () => [
    svg('path', { d: 'M0 -10L3 -3L10 -3L4.5 2L7 9L0 5L-7 9L-4.5 2L-10 -3L-3 -3Z' }),
    svg('circle', { class: 'inner', r: 2 }),
  ],
];
const LOOKS = ['viridia', 'anhela', 'fermenta', 'messoria']; // their colours
/** The figure of a species, for the board and for the list of the players. */
export const being = species => svg('g', { class: `being ${LOOKS[species]}` }, FIGURES[species]());

export class Board {
  /** pick(place): the reader has chosen a place among those that are offered. */
  constructor(pick) {
    this.pick = pick;
    this.cells = CENTRES.map(([x, y], place) => {
      const cell = svg('g', { transform: `translate(${Math.round(x)} ${Math.round(y)})` });
      cell.addEventListener('click', () => this.choose(place));
      cell.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        this.choose(place);
      });
      return cell;
    });
    this.offered = new Set();
    this.node = svg(
      'svg',
      { class: 'board-of-game', viewBox: '-200 -215 400 430', role: 'group', 'aria-label': it`L’isola` },
      this.cells,
    );
  }
  choose(place) {
    if (this.offered.has(place)) this.pick(place);
  }
  /** Draws a match; offered: the places that can be chosen, chosen: those that already are. */
  show(match, { offered = [], chosen = [] } = {}) {
    this.offered = new Set(offered);
    this.cells.forEach((cell, place) => {
      if (place === VOLCANO) {
        this.volcano(cell);
        return;
      }
      const [ground, homes] = [match.grounds[place], match.homes[place]];
      const open = this.offered.has(place);
      const marked = chosen.includes(place);
      cell.setAttribute('class', `place ${ground}${open ? ' open-place' : ''}${marked ? ' chosen' : ''}`);
      const [q, r] = PLACES[place];
      const who = homes.map(one => PEOPLE[one].name).join(', ') || it`libero`;
      cell.setAttribute('aria-label', `${GROUND_NAMES[ground]} ${q + 4}.${r + 4}: ${who}`);
      for (const [name, value] of [
        ['role', open ? 'button' : 'img'],
        ['tabindex', open ? '0' : '-1'],
        ['aria-pressed', open ? String(marked) : null],
      ])
        if (value === null) cell.removeAttribute(name);
        else cell.setAttribute(name, value);
      cell.replaceChildren(
        svg('path', { class: 'ground', d: hexagon(SIDE - 2) }),
        svg('path', { class: 'mark', d: MARKS[ground] }),
        ...homes.map((one, i) => {
          const figure = being(one);
          const x = homes.length > 1 ? (i ? 13 : -13) : 0;
          figure.setAttribute('transform', `translate(${x} -5)`);
          return figure;
        }),
      );
    });
  }
  volcano(cell) {
    cell.setAttribute('class', 'place volcano');
    cell.setAttribute('role', 'img');
    cell.setAttribute('aria-label', it`il Tifone`);
    cell.replaceChildren(
      svg('path', { class: 'ground', d: hexagon(SIDE - 2) }),
      svg('path', { class: 'cone', d: 'M-20 16L-6 -10L6 -10L20 16Z' }),
      svg('path', { class: 'plume', d: 'M0 -10c-6 -5 7 -9 0 -16' }),
    );
  }
}
