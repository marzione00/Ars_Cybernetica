// A piece of the board of the game of life on a flat figure: its places, those that are alive, and a film that follows
// them. The generations are worked out when they are asked for, and kept.
import { svg } from '../../common/dom.mjs';
import { put } from '../../system/forms.mjs';
import { Board } from '../../system/life.mjs';

const ROW = Math.sqrt(3) / 2;
const one = value => Number(value.toFixed(1));

/** The outline of a place, from its centre, on a board whose places are `size` apart. */
function outline(lattice, size) {
  if (lattice === 'square') {
    const r = one(size * 0.45);
    return `m${-r} ${-r}h${2 * r}v${2 * r}h${-2 * r}z`;
  }
  const r = size * 0.47;
  const [a, b] = [one(r * 1.1547), one(r * 0.57735)];
  return `m0 ${-a}l${one(r)} ${b}v${a}l${one(-r)} ${b}l${one(-r)} ${-b}v${-a}z`;
}
export class Patch {
  /**
   * wide and high are the places that are seen, corner the point of the drawing where they begin; empty: false draws only
   * the living ones, for a large board.
   */
  constructor(scene, { lattice = 'square', wide, high, size, corner = [0, 0], empty = true }) {
    Object.assign(this, { lattice, wide, high, size, corner });
    this.outline = outline(lattice, size);
    const [width, height] =
      lattice === 'square' ? [wide * size, high * size] : [(wide + 0.5) * size, (high * ROW + 0.3) * size];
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
    const [across, down] =
      lattice === 'square' ? [x + 0.5, y + 0.5] : [x + 0.5 + (((y % 2) + 2) % 2) / 2, 0.58 + y * ROW];
    return [one(corner[0] + across * size), one(corner[1] + down * size)];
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
