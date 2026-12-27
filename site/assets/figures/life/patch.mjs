// A piece of the board of the game of life on a flat figure: its places, those that are alive, and a film that follows
// them. The generations are worked out when they are asked for, and kept.
import { svg } from '../../common/dom.mjs';
import { put } from '../../system/forms.mjs';
import { Board } from '../../system/life.mjs';
import { centre, extent, outline } from './places.mjs';

const FULL = { square: 0.9, hexagon: 0.94 }; // how much of its room a place takes

export class Patch {
  /**
   * wide and high are the places that are seen, corner the point of the drawing where they begin; empty: false draws only
   * the living ones, for a large board.
   */
  constructor(scene, { lattice = 'square', wide, high, size, corner = [0, 0], empty = true }) {
    Object.assign(this, { lattice, wide, high, size, corner });
    this.outline = outline(lattice, size * FULL[lattice]);
    const [width, height] = extent(lattice, wide, high).map(v => v * size);
    this.measures = [width, height];
    scene.room(corner, [corner[0] + width, corner[1] + height]);
    const part = (name, colour) => {
      const path = svg('path', { class: 'top' });
      scene.add(new scene.Part(scene, name, path)).colour(colour);
      return path;
    };
    const every = Array.from({ length: wide * high }, (_, i) => [i % wide, Math.floor(i / wide)]);
    if (empty) part('solid ground', '').setAttribute('d', this.path(every));
    this.layers = new Map();
    this.layer = colour => {
      if (!this.layers.has(colour)) this.layers.set(colour, part('solid tile', colour));
      return this.layers.get(colour);
    };
  }
  centre([x, y]) {
    const { corner, size, lattice } = this;
    return centre(lattice, x, y).map((v, axis) => Number((corner[axis] + v * size).toFixed(1)));
  }
  path(places) {
    return places.map(place => `M${this.centre(place).join(' ')}${this.outline}`).join('');
  }
  /** Fills some places with a colour, in the place of those that had it. */
  fill(places, colour = 'blue') {
    const seen = places.filter(([x, y]) => x >= 0 && y >= 0 && x < this.wide && y < this.high);
    this.layer(colour).setAttribute('d', this.path(seen));
    return this;
  }
}
/** The places that are alive on a board, as [column, row], seen from a corner. */
export const living = (board, [left, top] = [0, 0]) =>
  [...board.cells.keys()]
    .filter(i => board.cells[i])
    .map(i => [(i % board.wide) - left, Math.floor(i / board.wide) - top]);

/** long: the generations that the moments of a figure reach; gives the one that is drawn at a point of a moment. */
export const passing = long => (k, t) => {
  const from = k ? long[k - 1] : 0;
  return Math.round(from + (long[k] - from) * t);
};
/** at(t) gives the living places of a form at a generation; the point is where it stands, on a board so large. */
export function follow(lattice, name, { side = 60, point, corner } = {}) {
  const board = put(new Board(lattice, side), name, point);
  const kept = [living(board, corner)];
  return t => {
    while (kept.length <= t) {
      board.step();
      kept.push(living(board, corner));
    }
    return kept[t];
  };
}
