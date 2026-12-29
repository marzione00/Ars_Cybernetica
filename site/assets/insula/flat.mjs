// The island drawn flat, for the browsers that cannot draw in relief and for the readers who prefer it: a column is a
// hexagon seen from above, with the same colours, and who moves is a small sign on it.
import { el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { sharpen } from '../play/canvas.mjs';
import { SHAPES } from '../relief/ground.mjs';
import { paintOf } from './paints.mjs';

const { row: ROW } = SHAPES.hexagon;
const SEA = { scuro: '#06181a', chiaro: '#a9cfd2' };
const css = ([r, g, b]) =>
  `rgb(${[r, g, b].map(v => Math.round(255 * Math.min(1, v) ** (1 / 2.2))).join(' ')})`;
/** The signs of who moves: a colour, and how large it is in columns. */
const SIGNS = {
  gull: ['#f3f5f2', 0.24],
  goat: ['#fff3d8', 0.36],
  dog: ['#7c4a2a', 0.44],
  star: ['#ff7f45', 0.4],
};

export class Flat {
  flat = true;
  constructor({ pick }) {
    this.node = el('canvas', { class: 'board', role: 'img', 'aria-label': it`L’isola vista dall’alto` });
    this.node.addEventListener('click', event => {
      const place = this.under(event);
      if (place !== null) pick(place);
    });
    this.room = null;
  }
  show(world) {
    this.world = world;
    this.draw();
  }
  /** The part of the page that nothing covers: the island stands in its middle. */
  whole(room) {
    this.room = room;
    this.draw();
  }
  draw() {
    const { node, world, room } = this;
    const [wide, high] = [node.clientWidth, node.clientHeight];
    if (!world || !room || !wide) return;
    sharpen(wide, high, node);
    const { left, right, top, foot } = room;
    const { land, goats, dogs, stars, nests } = world;
    const size = Math.min((right - left) / (2.2 * land.radius), (foot - top) / (2.1 * land.radius));
    Object.assign(this, { size, middle: [(left + right) / 2, (top + foot) / 2] });
    const pen = node.getContext('2d');
    pen.fillStyle = SEA[document.documentElement.dataset.theme] ?? SEA.scuro;
    pen.fillRect(0, 0, wide, high);
    land.list.forEach((one, k) => {
      pen.fillStyle = css(paintOf(world, k)[0]);
      this.hexagon(pen, one);
    });
    const signs = {
      gull: [...nests],
      goat: goats.map(({ k }) => k),
      dog: dogs.map(({ k }) => k),
      star: stars.map(({ k }) => k),
    };
    for (const [name, places] of Object.entries(signs)) {
      const [color, large] = SIGNS[name];
      pen.fillStyle = color;
      for (const k of places) {
        const [x, y] = this.at(land.list[k]);
        pen.beginPath();
        pen.arc(x, y, Math.max(1.2, large * size), 0, 7);
        pen.fill();
      }
    }
  }
  at({ x, z }) {
    return [this.middle[0] + x * this.size, this.middle[1] + z * this.size];
  }
  hexagon(pen, one) {
    const [x, y] = this.at(one);
    const side = (this.size / Math.sqrt(3)) * 1.02;
    pen.beginPath();
    for (let i = 0; i < 6; i++)
      pen.lineTo(x + side * Math.sin((i * Math.PI) / 3), y + side * Math.cos((i * Math.PI) / 3));
    pen.fill();
  }
  under({ clientX, clientY }) {
    const box = this.node.getBoundingClientRect();
    const { wide, high, place } = this.world.land;
    const x = (clientX - box.left - this.middle[0]) / this.size;
    const z = (clientY - box.top - this.middle[1]) / this.size;
    const b = Math.round(z / ROW + high / 2);
    const a = Math.round(x + wide / 2 - 0.5 * (b & 1));
    if (a < 0 || b < 0 || a >= wide || b >= high) return null;
    const found = place[b * wide + a];
    return found < 0 ? null : found;
  }
  dress() {
    this.draw();
  }
  // What only the relief has to do.
  awake() {}
  approach() {}
  erupt() {}
}
