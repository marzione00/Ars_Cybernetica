// The logbook of the wood: a row for each stroke, a column for each lamp. The lamps that come to rest stand together on
// the left, so that the still region can be seen.

const ROWS = 52;

export class Logbook {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
  }
  /** order: the lamps from left to right. */
  begin(order, width) {
    const sharp = Math.min(2, devicePixelRatio || 1);
    this.order = order;
    this.rows = [];
    this.width = width;
    this.cell = width / order.length;
    this.deep = Math.min(7, Math.max(2.6, this.cell));
    this.canvas.width = Math.round(width * sharp);
    this.canvas.height = Math.round(this.deep * ROWS * sharp);
    this.pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    this.dress();
  }
  dress() {
    const style = getComputedStyle(this.canvas);
    for (const name of ['glow', 'wrong']) this[name] = style.getPropertyValue(`--${name}-of-lamp`).trim();
  }
  add(state, twin) {
    this.rows.push({ state, twin });
    if (this.rows.length > ROWS) this.rows.shift();
    this.draw();
  }
  draw() {
    const { pen, cell, deep, order, rows, width } = this;
    pen.clearRect(0, 0, width, deep * ROWS);
    const [w, h] = [Math.max(1, cell * 0.88), deep * 0.86];
    for (const wrong of [false, true]) {
      pen.fillStyle = wrong ? this.wrong : this.glow;
      pen.beginPath();
      rows.forEach(({ state, twin }, y) =>
        order.forEach((i, x) => {
          const apart = Boolean(twin) && twin[i] !== state[i];
          if (apart === wrong && (wrong || state[i])) pen.rect(x * cell, y * deep, w, h);
        }),
      );
      pen.fill();
    }
  }
}
