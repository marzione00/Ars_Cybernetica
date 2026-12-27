// The board of the laboratory, drawn on a canvas as a pavement seen from a little above: a living place is a column that
// rises, and its colour tells for how long it has been alive. What has just died leaves a trace that fades.

const ROW = Math.sqrt(3) / 2;
const TILT = 0.84; // how much the depth is shortened
const LIFT = 0.62; // the height of a living column, against the width of a place
const FADING = 0.86; // what remains of a trace after a generation
const AGES = [1, 4, 20, 100, Infinity]; // the last generation of each colour
const COLOURS = ['--young', '--grown', '--ripe', '--old', '--ancient'];
const EDGES = {
  hexagon: [0, 1, 2, 3, 4, 5].map(i => [
    Math.sin((Math.PI * i) / 3) / Math.sqrt(3),
    -Math.cos((Math.PI * i) / 3) / Math.sqrt(3),
  ]),
  square: [
    [-0.5, -0.5],
    [0.5, -0.5],
    [0.5, 0.5],
    [-0.5, 0.5],
  ],
};
// The corners between which the visible sides go down.
const SIDES = {
  hexagon: [
    [4, 3],
    [3, 2],
  ],
  square: [[3, 2]],
};

export class Tiles {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.ground = document.createElement('canvas');
    this.cursor = null; // the place where the keyboard is
  }
  /** Prepares the drawing of a board, in so many pixels of width. */
  fit(board, width) {
    const { lattice, wide, high } = board;
    const hexagons = lattice === 'hexagon';
    const sharp = Math.min(2, devicePixelRatio || 1);
    this.board = board;
    this.step = width / (wide + (hexagons ? 0.5 : 0));
    this.row = this.step * TILT * (hexagons ? ROW : 1);
    this.top = this.step * (LIFT + 0.62);
    const height = this.top + this.row * (high - 1) + this.step * 0.62;
    for (const one of [this.canvas, this.ground]) {
      one.width = Math.round(width * sharp);
      one.height = Math.round(height * sharp);
      one.getContext('2d').setTransform(sharp, 0, 0, sharp, 0, 0);
    }
    const size = this.step * (this.step > 7 ? 0.93 : 0.98);
    this.corners = EDGES[lattice].map(([x, y]) => [x * size, y * size * TILT]);
    this.rows = Array.from({ length: high }, (_, y) => y);
    for (const name of ['was', 'now']) this[name] = new Uint8Array(wide * high);
    this.tones = new Uint8Array(wide * high);
    this.traces = new Float32Array(wide * high);
    this.dress();
    this.take();
  }
  /** Reads the colours of the theme and draws the empty places, which do not change. */
  dress() {
    const style = getComputedStyle(this.canvas);
    const colour = name => style.getPropertyValue(name).trim();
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
    const { wide, lattice } = this.board;
    const y = Math.floor(i / wide);
    const shift = lattice === 'hexagon' ? (y % 2) / 2 : 0;
    return [(0.5 + (i % wide) + shift) * this.step, this.top + y * this.row];
  }
  /** The place under a point, given in pixels; null outside the board. */
  under(x, y) {
    const { wide, high } = this.board;
    const about = Math.round((y - this.top) / this.row);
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
  take(aged = false) {
    const { cells, ages } = this.board;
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
    const { pen, board, canvas } = this;
    pen.save();
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(this.ground, 0, 0);
    pen.restore();
    this.fade(pen);
    for (const y of this.rows) this.rise(pen, y * board.wide, (y + 1) * board.wide, progress);
    if (this.cursor !== null) {
      pen.beginPath();
      this.outline(pen, this.cursor, this.now[this.cursor] ? this.step * LIFT : 0);
      pen.strokeStyle = this.mark;
      pen.lineWidth = 2.5;
      pen.stroke();
    }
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
    const sides = SIDES[this.board.lattice];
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
