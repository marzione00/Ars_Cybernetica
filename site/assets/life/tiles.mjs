// The flat view of a board, on a canvas: a pavement seen from a little above, where a living place is a column that rises,
// and its colour tells for how long it has been alive. What has just died leaves a trace that fades. It stands in for
// relief.mjs where the card is missing.
import { centre, corners, extent } from '../figures/life/places.mjs';
import { colours, pointed, sharpen } from '../play/canvas.mjs';
import { Board } from '../system/life.mjs';

const TILT = 0.84; // how much the depth is shortened
const LIFT = 0.62; // the height of a living column, against the width of a place
const MARGIN = 0.12; // above and below the board, against the same width
const FADING = 0.7; // what remains of a trace after a generation
const ACROSS = { small: 34, medium: 60, large: 110 }; // places in a row, on a picture as wide as a phone held upright
const PHONE = 420; // pixels
const AGES = [1, 4, 20, 100, Infinity]; // the last generation of each colour
const COLOURS = ['--young', '--grown', '--ripe', '--old', '--ancient'];
// The corners between which the visible sides go down.
const SIDES = {
  hexagon: [
    [4, 3],
    [3, 2],
  ],
  square: [[3, 2]],
};

/** Here the view does not move: whoever turns or approaches it finds nothing to do. */
const STILL = { turn() {}, approach() {}, shift() {} };

export class Tiles {
  flat = true;
  camera = STILL;
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.ground = document.createElement('canvas');
    this.cursor = null; // the place where the keyboard is
    this.marks = []; // the places about to change
  }
  /** A new board that fills the picture; it closes on itself. */
  board(lattice, size, rule) {
    const { clientWidth: width, clientHeight: height } = this.canvas.parentElement;
    const wide = Math.round(ACROSS[size] * Math.max(1, Math.min(2.6, width / PHONE)));
    const row = lattice === 'hexagon' ? Math.sqrt(3) / 2 : 1;
    const high = Math.max(4, Math.floor(((height / width) * wide - LIFT) / (row * TILT) / 2) * 2);
    this.fit(new Board(lattice, wide, high, rule), width);
    return this.shown;
  }
  /** Prepares the drawing of a board, in so many pixels of width. */
  fit(board, width) {
    const { lattice, wide, high } = board;
    const [across, down] = extent(lattice, wide, high);
    this.shown = board;
    this.width = width;
    this.step = width / across;
    this.top = this.step * (LIFT + MARGIN);
    sharpen(width, this.top + this.step * (down * TILT + MARGIN), this.canvas, this.ground);
    const full = this.step * (this.step > 7 ? 0.93 : 0.98);
    this.corners = corners(lattice).map(([x, y]) => [x * full, y * full * TILT]);
    this.rows = Array.from({ length: high }, (_, y) => y);
    for (const name of ['was', 'now']) this[name] = new Uint8Array(wide * high);
    this.tones = new Uint8Array(wide * high);
    this.traces = new Float32Array(wide * high);
    this.dress();
    this.take();
  }
  /** Reads the colours of the theme and draws the empty places, which do not change. */
  dress() {
    const colour = colours(this.canvas);
    this.colours = COLOURS.map(colour);
    [this.trace, this.mark] = ['--trace', '--second'].map(colour);
    const pen = this.ground.getContext('2d');
    pen.clearRect(0, 0, this.ground.width, this.ground.height);
    pen.beginPath();
    this.now.forEach((_, i) => this.outline(pen, i, 0));
    pen.fillStyle = colour('--empty');
    pen.fill();
    pen.strokeStyle = colour('--joint');
    pen.lineWidth = 0.7;
    if (this.step > 7) pen.stroke();
  }
  /** The centre of a place, in pixels. */
  centre(i) {
    const { wide, lattice } = this.shown;
    const [x, y] = centre(lattice, i % wide, Math.floor(i / wide));
    return [x * this.step, this.top + y * this.step * TILT];
  }
  /** The place under a pointer; null outside the board. */
  under(event) {
    const [x, y] = pointed(this, event);
    const { wide, high } = this.shown;
    const [first, next] = [this.centre(0)[1], this.centre(wide)[1]];
    const about = Math.round((y - first) / (next - first));
    let [best, least] = [null, 0.6 * this.step];
    for (let row = about - 1; row <= about + 1; row++) {
      if (row < 0 || row >= high) continue;
      for (let i = row * wide; i < (row + 1) * wide; i++) {
        const [a, b] = this.centre(i);
        const far = Math.hypot(a - x, (b - y) / TILT);
        if (far < least) [best, least] = [i, far];
      }
    }
    return best;
  }
  /** Takes the state of the board: what is drawn passes from the state before to this one. */
  take(aged = false, changing = []) {
    const { cells, ages } = this.shown;
    this.marks = changing;
    this.was.set(this.now);
    this.now.set(cells);
    for (let i = 0; i < cells.length; i++) {
      if (aged) this.traces[i] = this.traces[i] < 0.06 ? 0 : this.traces[i] * FADING;
      if (cells[i]) this.tones[i] = AGES.findIndex(last => ages[i] <= last);
      else if (this.was[i]) this.traces[i] = 1;
    }
  }
  outline(pen, i, height) {
    const [x, y] = this.centre(i);
    this.corners.forEach(([a, b], k) => pen[k ? 'lineTo' : 'moveTo'](x + a, y + b - height));
    pen.closePath();
  }
  side(pen, i, height, [from, to]) {
    const [x, y] = this.centre(i);
    const [[a, b], [c, d]] = [this.corners[from], this.corners[to]];
    pen.moveTo(x + a, y + b - height);
    pen.lineTo(x + c, y + d - height);
    pen.lineTo(x + c, y + d);
    pen.lineTo(x + a, y + b);
    pen.closePath();
  }
  /** Draws the passage from the state before to the present one; progress goes from 0 to 1. */
  draw(progress = 1) {
    const { pen, shown, canvas } = this;
    pen.save();
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(this.ground, 0, 0);
    pen.restore();
    this.fade(pen);
    for (const y of this.rows) this.rise(pen, y * shown.wide, (y + 1) * shown.wide, progress);
    this.ring(this.marks, 1.5);
    if (this.cursor !== null) this.ring([this.cursor], 2.5);
  }
  ring(places, width) {
    const { pen } = this;
    pen.beginPath();
    for (const i of places) this.outline(pen, i, this.now[i] ? this.step * LIFT : 0);
    pen.strokeStyle = this.mark;
    pen.lineWidth = width;
    pen.stroke();
  }
  /** The place in the middle of the picture. */
  get middle() {
    const { shown } = this;
    return shown.at(shown.wide >> 1, shown.high >> 1);
  }
  get heart() {
    return this.middle;
  }
  /** The traces, gathered by their strength. */
  fade(pen) {
    pen.fillStyle = this.trace;
    for (const [low, high] of [
      [0.05, 0.3],
      [0.3, 0.6],
      [0.6, 1.1],
    ]) {
      pen.beginPath();
      this.traces.forEach((trace, i) => {
        if (trace >= low && trace < high && !this.now[i]) this.outline(pen, i, 0);
      });
      pen.globalAlpha = low * 0.42 + 0.04;
      pen.fill();
    }
    pen.globalAlpha = 1;
  }
  /** The living places of a row, from the oldest colour to the youngest. Those behind are drawn before. */
  rise(pen, from, to, progress) {
    const { was, now, tones, step, colours } = this;
    const sides = SIDES[this.shown.lattice];
    colours.forEach((colour, tone) => {
      const list = [];
      for (let i = from; i < to; i++) if ((was[i] || now[i]) && tones[i] === tone) list.push(i);
      if (!list.length) return;
      const height = i => step * LIFT * (was[i] + (now[i] - was[i]) * progress);
      pen.fillStyle = colour;
      sides.forEach((side, k) => {
        pen.beginPath();
        for (const i of list) this.side(pen, i, height(i), side);
        pen.fillStyle = colour;
        pen.fill();
        pen.fillStyle = `rgb(0 0 0 / ${k ? 0.6 : 0.42})`;
        pen.fill();
      });
      pen.fillStyle = colour;
      pen.beginPath();
      for (const i of list) if (height(i) > 0.5) this.outline(pen, i, height(i));
      pen.fill();
    });
  }
}
