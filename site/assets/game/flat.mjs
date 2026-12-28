// The board of the game drawn flat, for the browsers that cannot draw in relief and for the readers who prefer it. Every
// territory is a button, for the mouse, for the keyboard and for whoever listens to the page.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { threatened } from './breath.mjs';
import { inset } from './icons.mjs';
import { LANDS, PLACES, SPECIES, VOLCANO, colonies } from './rules.mjs';
import { SIGN_WORDS } from './tale.mjs';
import { FATES, GROUND_NAMES, PEOPLE } from './words.mjs';

const SIDE = 34;
const CENTRES = PLACES.map(([q, r]) => [SIDE * 1.5 * q, SIDE * Math.sqrt(3) * (r + q / 2)]);
const hexagon = side =>
  `M${Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI * i) / 3;
    return `${(side * Math.cos(angle)).toFixed(1)} ${(side * Math.sin(angle)).toFixed(1)}`;
  }).join('L')}Z`;
/** The marks of the grounds, small, at the foot of the hexagon. */
const MARKS = {
  water: 'M-9 23q3 -4 6 0t6 0t6 0',
  meadow: 'M-8 26v-6M-3 26v-9M2 26v-6M7 26v-8',
  mud: 'M-9 21h7M0 24h8M-5 27h4',
  stone: 'M-9 27l4 -7l4 7zM1 27l4 -5l4 5z',
};
/** Where the figures stand in a hexagon, when there are one, two, three or more species. */
const [LEFT, RIGHT, UP, MID, DOWN] = [-14, 14, -16, -5, 6];
const POSTS = {
  1: [[0, MID]],
  2: [
    [LEFT, MID],
    [RIGHT, MID],
  ],
  3: [
    [LEFT, UP + 4],
    [RIGHT, UP + 4],
    [0, DOWN],
  ],
  4: [
    [LEFT, UP + 4],
    [RIGHT, UP + 4],
    [LEFT, DOWN],
    [RIGHT, DOWN],
  ],
  6: [LEFT, RIGHT].flatMap(x => [UP, MID + 1, DOWN + 2].map(y => [x, y])),
};
POSTS[5] = POSTS[6];
/** How a colony would live in a territory that is offered. */
const PROSPECTS = { 1: 'good', 0: 'fair', [-1]: 'poor' };

/** Who lives in a territory: [species, how many]. */
export const dwellers = (match, place) =>
  [...SPECIES.keys()].map(species => [species, colonies(match, place, species)]).filter(([, many]) => many);
/** A territory in words. */
export const described = (match, place) =>
  [
    GROUND_NAMES[match.grounds[place]],
    ...dwellers(match, place).map(([species, many]) => `${PEOPLE[species].name} ${many}`),
  ].join(', ');

export class Flat {
  flat = true;
  /** pick(place): a territory has been chosen; point(place): the keyboard has reached it. */
  constructor({ pick, point }) {
    this.cells = CENTRES.map(([x, y], place) => {
      const cell = svg('g', { transform: `translate(${Math.round(x)} ${Math.round(y)})` });
      if (place === VOLCANO) return cell;
      cell.addEventListener('click', () => pick(place));
      cell.addEventListener('focus', () => cell.matches(':focus-visible') && point(place));
      cell.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        pick(place);
      });
      return cell;
    });
    this.node = svg(
      'svg',
      { class: 'board', viewBox: '-215 -215 430 430', role: 'group', 'aria-label': it`L’isola` },
      this.cells,
    );
    this.volcano(this.cells[VOLCANO]);
  }
  /** marks: as in relief.mjs. */
  show(match, marks = {}) {
    const menaced = threatened(match);
    for (const place of LANDS) {
      const cell = this.cells[place];
      const here = dwellers(match, place);
      const states = ['chosen', 'told'].filter(kind => marks[kind]?.includes(place));
      const fate = marks.offered?.get(place);
      if (fate !== undefined) states.push('offered', PROSPECTS[fate]);
      if (match.sick?.place === place) states.push('sick');
      if (menaced === place) states.push('menaced');
      cell.setAttribute('class', ['place', match.grounds[place], ...states].join(' '));
      for (const [name, value] of Object.entries({
        role: 'button',
        tabindex: 0,
        'aria-label': [
          described(match, place) + (fate === undefined ? '' : `: ${FATES[fate]}`),
          ...(menaced === place ? [SIGN_WORDS[match.eruptions[match.turn]].label] : []),
        ].join('. '),
        'aria-pressed': String(states.includes('chosen')),
      }))
        cell.setAttribute(name, value);
      cell.replaceChildren(
        svg('path', { class: 'ground', d: hexagon(SIDE - 2) }),
        svg('path', { class: 'mark', d: MARKS[match.grounds[place]] }),
        ...here.flatMap(([species, many], i) => {
          const [x, y] = POSTS[here.length][i];
          const size = here.length < 2 ? 19 : 14;
          return [
            inset(species, x - size / 2 - 3, y - size / 2, size),
            svg('text', { x: x + size / 2 - 2, y: y + 5 }, String(many)),
          ];
        }),
      );
    }
  }
  volcano(cell) {
    cell.setAttribute('class', 'place volcano');
    cell.append(
      svg('path', { class: 'ground', d: hexagon(SIDE - 2) }),
      svg('path', { class: 'cone', d: 'M-22 18L-6 -10H6L22 18Z' }),
      svg('path', { class: 'plume', d: 'M0 -12q-6 -6 0 -10t2 -8' }),
      svg('title', {}, GROUND_NAMES.volcano),
    );
  }
  // What only the relief has to do.
  awake() {}
  fresh() {}
  dress() {}
  exhale() {}
  gestures() {}
  wander() {}
}
