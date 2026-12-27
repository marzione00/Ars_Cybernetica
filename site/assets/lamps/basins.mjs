// The map of the states of a small network: every point is a state of all the lamps, and leads to another. In the end
// every way enters a ring. The states that end in the same ring form a basin.

const ROOM = 5; // between two basins, in pixels
const TURN = 2 * Math.PI;

/** The states of a basin around its ring: for each one its angle and its distance, from 0 to 1. */
function fan({ to, where }, basin, index) {
  const sources = new Map();
  where.forEach((one, s) => {
    if (one !== index || basin.cycle.includes(s)) return;
    sources.set(to[s], [...(sources.get(to[s]) ?? []), s]);
  });
  const weights = new Map();
  const weigh = s => {
    const sum = (sources.get(s) ?? []).reduce((all, one) => all + weigh(one), 0);
    weights.set(s, Math.max(1, sum));
    return weights.get(s);
  };
  const total = basin.cycle.reduce((all, s) => all + weigh(s), 0);
  const spots = [];
  let deepest = 0;
  const lay = (s, from, wide, depth) => {
    spots.push([s, from + wide / 2, depth]);
    deepest = Math.max(deepest, depth);
    let at = from;
    for (const one of sources.get(s) ?? []) {
      const share = (wide * weights.get(one)) / weights.get(s);
      lay(one, at, share, depth + 1);
      at += share;
    }
  };
  let at = 0;
  for (const s of basin.cycle) {
    const wide = (TURN * weights.get(s)) / total;
    lay(s, at, wide, 0);
    at += wide;
  }
  // A single state stands in the middle; a longer ring leaves room for the ways that enter it.
  const inner = basin.cycle.length === 1 ? 0 : Math.min(0.55, 0.16 + 0.035 * basin.cycle.length);
  return spots.map(([s, angle, depth]) => [s, angle, inner + ((1 - inner) * depth) / Math.max(1, deepest)]);
}
/** Discs that do not touch, the first in the middle and the others as close to it as they can. */
function pack(radii, flat) {
  const placed = [];
  for (const r of radii) {
    let found = placed.length ? null : [0, 0];
    for (let i = 0; !found; i++) {
      const [far, angle] = [2.2 * Math.sqrt(i), i * 2.39996];
      const [x, y] = [far * Math.cos(angle) * flat, far * Math.sin(angle)];
      if (placed.every(([a, b, other]) => Math.hypot(a - x, b - y) >= other + r + ROOM)) found = [x, y];
    }
    placed.push([...found, r]);
  }
  return placed;
}
export class Basins {
  constructor(canvas) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.still = document.createElement('canvas');
  }
  fit(states, width) {
    const { where, basins } = states;
    const height = Math.round(width * (width < 520 ? 1 : 0.62));
    const discs = pack(
      basins.map(({ size }) => 5 + 9 * Math.sqrt(size)),
      width / height,
    );
    const reach = [0, 1].map(axis => [
      Math.min(...discs.map(disc => disc[axis] - disc[2])),
      Math.max(...discs.map(disc => disc[axis] + disc[2])),
    ]);
    const [[left, right], [top, foot]] = reach;
    const scale = Math.min((width - 24) / (right - left), (height - 24) / (foot - top));
    const centre = [width / 2 - (scale * (left + right)) / 2, height / 2 - (scale * (top + foot)) / 2];
    this.spots = new Array(where.length);
    basins.forEach((basin, index) => {
      const [x, y, r] = discs[index];
      for (const [s, angle, far] of fan(states, basin, index))
        this.spots[s] = [
          centre[0] + scale * (x + r * far * Math.cos(angle)),
          centre[1] + scale * (y + r * far * Math.sin(angle)),
        ];
    });
    const sharp = Math.min(2, devicePixelRatio || 1);
    for (const one of [this.canvas, this.still]) {
      one.width = Math.round(width * sharp);
      one.height = Math.round(height * sharp);
      one.getContext('2d').setTransform(sharp, 0, 0, sharp, 0, 0);
    }
    Object.assign(this, { states, width, height });
    this.dress();
  }
  colour = basin => this.colours[basin % this.colours.length];
  dress() {
    if (!this.states) return;
    const style = getComputedStyle(this.canvas);
    const colour = name => style.getPropertyValue(name).trim();
    this.colours = [1, 2, 3, 4, 5, 6].map(i => colour(`--basin-${i}`));
    this.mark = colour('--mark-of-lamp');
    this.paint();
  }
  /** All the ways and all the states, which do not change. */
  paint() {
    const { to, where, basins } = this.states;
    const pen = this.still.getContext('2d');
    pen.clearRect(0, 0, this.width, this.height);
    const size = Math.max(1.1, Math.min(4, 42 / Math.sqrt(to.length)));
    basins.forEach(({ cycle }, index) => {
      const own = [...where.keys()].filter(s => where[s] === index);
      pen.strokeStyle = pen.fillStyle = this.colour(index);
      pen.globalAlpha = 0.5;
      pen.lineWidth = 0.8;
      pen.beginPath();
      for (const s of own) this.way(pen, s);
      pen.stroke();
      pen.globalAlpha = 0.9;
      pen.beginPath();
      for (const s of own) this.dot(pen, s, size);
      pen.fill();
      pen.globalAlpha = 1;
      pen.lineWidth = 2.6;
      pen.beginPath();
      for (const s of cycle) this.way(pen, s);
      pen.stroke();
      pen.beginPath();
      for (const s of cycle) this.dot(pen, s, size * 1.9);
      pen.fill();
    });
  }
  way(pen, s) {
    pen.moveTo(...this.spots[s]);
    pen.lineTo(...this.spots[this.states.to[s]]);
  }
  dot(pen, s, size) {
    const [x, y] = this.spots[s];
    pen.moveTo(x + size, y);
    pen.arc(x, y, size, 0, TURN);
  }
  /** Marks the present state and the way that it will follow. */
  show(state) {
    const { pen, width, height, still } = this;
    pen.clearRect(0, 0, width, height);
    pen.drawImage(still, 0, 0, width, height);
    pen.strokeStyle = this.mark;
    pen.lineWidth = 2.4;
    pen.beginPath();
    const seen = new Set();
    for (let s = state; !seen.has(s); s = this.states.to[s]) {
      seen.add(s);
      this.way(pen, s);
    }
    pen.stroke();
    pen.fillStyle = this.mark;
    pen.beginPath();
    this.dot(pen, state, 6);
    pen.fill();
  }
  under(x, y) {
    let [best, least] = [null, 16];
    this.spots.forEach(([a, b], s) => {
      const far = Math.hypot(a - x, b - y);
      if (far < least) [best, least] = [s, far];
    });
    return best;
  }
}
