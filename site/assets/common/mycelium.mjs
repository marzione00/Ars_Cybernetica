// The mycelium that grows on the honeycomb of the background: a few threads in the first part of the book, many in the
// third and in the fourth. A thread is a list of points, with the moment at which it leaves the first.

const SPORES = [3, 5, 8, 8]; // the places from which it grows, for each part of the book
const LENGTHS = [9, 15, 24, 24]; // hexagons that a thread crosses
const GROWTH = 1.6; // hexagons a second
const THREADS = 3; // from each spore
const TURN = Math.PI / 3; // between two neighbours of a hexagon

/** Numbers between 0 and 1 that are the same at every visit. */
export function chance(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}
/** A thread up to a point of its way, as a curve that passes half way between its points. */
function trace(pen, points, reached) {
  const n = Math.min(points.length - 1, Math.floor(reached));
  if (n < 1) return;
  pen.moveTo(...points[0]);
  for (let i = 1; i < n; i++) {
    const [[x, y], [a, b]] = [points[i], points[i + 1]];
    pen.quadraticCurveTo(x, y, (x + a) / 2, (y + b) / 2);
  }
  pen.lineTo(...points[n]);
}
export class Mycelium {
  /** part: the part of the book, from 1; step: the distance between two neighbouring hexagons. */
  constructor(part, step) {
    this.part = part;
    this.step = step;
  }
  /** Lays the threads on a window. They start from its sides, where the text does not cover them. */
  sow(width, height) {
    const random = chance(97 + this.part);
    const spores = SPORES[this.part - 1];
    this.threads = [];
    for (let i = 0; i < spores; i++) {
      const side = i % 2 ? 0.86 + 0.14 * random() : 0.14 * random();
      const down = (i + random()) / spores;
      for (let k = 0; k < THREADS; k++)
        this.stretch([side * width, down * height], random() * 6.3, 2 * i, LENGTHS[this.part - 1], 2, random);
    }
  }
  /** From a hexagon to one of its neighbours, keeping more or less the direction, and dividing now and then. */
  stretch([x, y], towards, from, long, branches, random) {
    const points = [[x, y]];
    let left = branches;
    let direction = towards;
    for (let i = 1; i <= long; i++) {
      direction += (random() - 0.5) * 1.1;
      const angle = Math.round((direction - TURN / 2) / TURN) * TURN + TURN / 2;
      x += Math.cos(angle) * this.step + (random() - 0.5) * 7;
      y += Math.sin(angle) * this.step + (random() - 0.5) * 7;
      points.push([x, y]);
      if (left > 0 && i > 2 && random() < 0.22) {
        const aside = direction + (random() < 0.5 ? 1 : -1);
        this.stretch([x, y], aside, from + i, Math.ceil((long - i) * 0.8), left - 1, random);
        left--;
      }
    }
    this.threads.push({ points, from });
  }
  /** Draws what has grown after some seconds; colours: that of the threads and that of the exchanges. */
  draw(pen, seconds, { thread, exchange }) {
    const grown = seconds * GROWTH;
    pen.lineCap = 'round';
    pen.lineWidth = 1.1;
    pen.beginPath();
    for (const { points, from } of this.threads) trace(pen, points, grown - from);
    pen.strokeStyle = thread;
    pen.stroke();
    // The exchanges: a bright point runs along the threads that have grown whole.
    pen.fillStyle = exchange;
    const every = Math.max(1, 4 - this.part);
    this.threads.forEach(({ points, from }, i) => {
      const long = points.length - 1;
      if (grown - from < long || i % every) return;
      const at = (seconds * 1.4 + i * 5.3) % (long + 6);
      if (at >= long) return;
      const k = Math.floor(at);
      const [[x, y], [a, b]] = [points[k], points[k + 1]];
      pen.beginPath();
      pen.arc(x + (a - x) * (at - k), y + (b - y) * (at - k), 1.9, 0, 2 * Math.PI);
      pen.fill();
    });
  }
}
