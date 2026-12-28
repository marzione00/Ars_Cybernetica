// The board of the game of life seen in relief: a living place is a column that rises and shines. It offers the page the
// same things as the flat drawing of tiles.mjs, for the browsers that can.
import { NARROW } from '../play/scene.mjs';
import { Camera } from '../relief/camera.mjs';
import { SHAPES } from '../relief/ground.mjs';
import { rgb, skyOf } from '../relief/light.mjs';
import { Stage } from '../relief/stage.mjs';
import { Board } from '../system/life.mjs';
import { blend, slope } from '../system/noise.mjs';
import { SIGNS } from './clearing.mjs';
import { island } from './island.mjs';

const FAR = { target: [-6, 3, -8], away: 122, yaw: 0.46, pitch: 0.34 };
const NEAR = { target: [6, 2, 20], away: 34, yaw: 0.3, pitch: 0.66 };
const WHOLE = 3.1; // how far the eye stands, for each step from the middle of a clearing to its shore
const FADING = 0.72; // what remains of a trace after a generation
const CHANGING = 255; // the mark of what is about to change
const TONES = { young: [0.66, 1, 0.78], grown: rgb('#6cf5a6'), old: rgb('#4f9dff'), ember: rgb('#f2b648') };
/** The light that a living place throws around it, by its age: three bytes for each. */
const thrown = ({ grown, old }) =>
  Uint8Array.from({ length: 256 * 3 }, (_, i) => {
    const age = Math.floor(i / 3);
    const tone = age < 7 ? blend([0.5, 1, 0.68], grown, age / 7) : blend(grown, old, slope(7, 40, age));
    return tone[i % 3] * 235;
  });
/** The paint of the places that a challenge marks: a colour, how much it covers, how much light it has of its own. */
const PAINTS = {
  lit: { color: rgb('#f2b648'), covers: 0.8, light: 0.34 },
  shut: { color: rgb('#e0452e'), covers: 0.8, light: 0.3 },
  free: { color: rgb('#7fb4a2'), covers: 0.3, light: 0 },
};

export class Relief {
  /** forced: also where the browser warns that it will be slow. tones: other colours for what lives. */
  constructor(canvas, forced, tones = {}) {
    this.canvas = canvas;
    this.tones = { ...TONES, ...tones };
    this.thrown = thrown(this.tones);
    this.camera = new Camera(FAR, [9, 190]);
    this.stage = new Stage(canvas, this.camera, this.tones, forced);
    this.near = false;
    this.dress();
  }
  /** A new board, on an island of a given size; its places are those of the pavement, or of a clearing (see island.mjs). */
  board(lattice, size, rule, clearing = null) {
    const made = island(lattice, size, clearing);
    const { wide, high, open, by, paints } = made;
    if (this.by !== by) {
      const { target, away } = FAR;
      Object.assign(this.camera, structuredClone(FAR), { target: target.map(v => v * by), away: away * by });
      this.camera.limits = [9, 190 * by];
      this.near = false;
    }
    Object.assign(this, { by, clearing, island: made, shown: new Board(lattice, wide, high, rule, open) });
    this.states = new Uint8Array(wide * high * 4);
    this.before = new Uint8Array(wide * high);
    this.traces = new Float32Array(wide * high);
    this.shine = new Uint8Array(wide * high * 4);
    // The lava shines too, and does not change.
    for (let i = 3; i < paints.length; i += 4)
      if (paints[i]) this.shine.set([255, paints[i] * 0.45, paints[i] * 0.08], i - 3);
    this.stage.lay(made);
    this.take();
    return this.shown;
  }
  /** Paints the places that a challenge marks: { lit, shut, free }, lists of places. */
  sign(marked) {
    const { paints } = this.island;
    const all = paints.slice();
    for (const name of [...SIGNS].reverse()) {
      const { color, covers, light } = PAINTS[name];
      for (const i of marked[name] ?? []) {
        const own = [0, 1, 2].map(k => (all[i * 4 + k] / 255) ** 2);
        const mixed = blend(own, color, covers).map(v => Math.sqrt(v) * 255);
        all.set([...mixed, light * 255], i * 4);
      }
    }
    this.stage.paint(all);
  }
  dress() {
    this.stage.sky = { ...skyOf(document.documentElement.dataset.theme === 'chiaro') };
  }
  /** Takes the state of the board. aged: a generation has passed; changing: the places to be marked. */
  take(aged = false, changing = []) {
    const { cells, ages, open } = this.shown;
    const { states, shine, before, traces, thrown } = this;
    for (let i = 0, k = 0; i < cells.length; i++, k += 4) {
      if (!open[i]) continue;
      const alive = cells[i];
      if (!aged) traces[i] = 0;
      else if (before[i] && !alive) traces[i] = 1;
      else traces[i] *= FADING;
      states[k] = alive * 255;
      states[k + 1] = (aged ? before[i] : alive) * 255;
      states[k + 2] = Math.min(255, ages[i] - 1);
      states[k + 3] = traces[i] * 127;
      const from = states[k + 2] * 3;
      const ember = traces[i] * 30;
      shine[k] = alive ? thrown[from] : ember;
      shine[k + 1] = alive ? thrown[from + 1] : ember * 0.6;
      shine[k + 2] = alive ? thrown[from + 2] : ember * 0.1;
      before[i] = alive;
    }
    for (const i of changing) states[i * 4 + 3] = CHANGING;
    this.stage.show(states, shine);
  }
  set cursor(place) {
    this.stage.cursor = place ?? -1;
  }
  /** One picture; progress of the passage from the state before to the present one; seconds of the sea and of the smoke.
   *  It says whether the view moves. */
  draw(progress, seconds) {
    const moves = this.camera.move(performance.now());
    this.stage.passage = progress;
    this.stage.draw(seconds);
    return moves;
  }
  /** The place under a pointer: its ray is followed until it goes below the ground. */
  under({ clientX, clientY }) {
    const { canvas, camera, shown } = this;
    const { heights } = this.island;
    const { shift, row } = SHAPES[shown.lattice];
    const box = canvas.getBoundingClientRect();
    const { eye, way } = camera.ray(clientX - box.left, clientY - box.top, box.width, box.height);
    const most = 30 * this.by;
    const step = Math.max(0.12, camera.away * 0.0012);
    for (let d = Math.max(0, (most - eye[1]) / way[1]); d < camera.away * 12; d += step) {
      const [x, y, z] = eye.map((v, i) => v + way[i] * d);
      if (y < -1) return null;
      const b = Math.round(z / row + shown.high / 2);
      const a = Math.round(x + shown.wide / 2 - shift * (b & 1));
      if (a < 0 || b < 0 || a >= shown.wide || b >= shown.high) continue;
      const place = b * shown.wide + a;
      if (y <= heights[place * 4]) return shown.open[place] ? place : null;
    }
    return null;
  }
  /** Goes near the pavement, or back to where the whole island is seen. at: a place to be looked at. */
  approach(near, softly, at = null) {
    this.near = near;
    this.stage.blur = near ? 0.75 : 0.5;
    const { by } = this;
    if (!near)
      return this.camera.go({ ...FAR, target: FAR.target.map(v => v * by), away: FAR.away * by }, softly);
    // The tools cover the right side, or the lower half of a narrow screen: what is looked at stands clear of them.
    const narrow = this.canvas.clientWidth <= NARROW;
    const { clearing } = this;
    const open = clearing && !this.canvas.parentElement.classList.contains('closed');
    const [aside, down] = narrow ? [0, open ? 0.36 : 0.22] : [clearing ? 0.05 : 0.08, 0];
    const usual = clearing ? Math.max(24, clearing.room * WHOLE) : NEAR.away;
    const away = usual * (narrow ? (clearing ? 1.55 : 1.35) : 1.15);
    const [s, c] = [Math.sin(NEAR.yaw), Math.cos(NEAR.yaw)];
    const moved = [c * aside + s * down, 0, c * down - s * aside];
    const target = (at === null ? NEAR.target.map(v => v * by) : this.point(at)).map(
      (v, i) => v + moved[i] * away,
    );
    return this.camera.go({ ...NEAR, away, target }, softly);
  }
  point(place) {
    const { wide, high, lattice } = this.shown;
    const { shift, row } = SHAPES[lattice];
    const [a, b] = [place % wide, Math.floor(place / wide)];
    return [a + shift * (b & 1) - wide / 2, this.island.heights[place * 4], (b - high / 2) * row];
  }
  /** The place that can live nearest to a point of the ground. */
  nearest([x, , z]) {
    const { shown } = this;
    const { row } = SHAPES[shown.lattice];
    const [a, b] = [Math.round(x + shown.wide / 2), Math.round(z / row + shown.high / 2)];
    for (let far = 0; far < shown.wide; far++)
      for (const [dx, dy] of [
        [0, far],
        [far, 0],
        [-far, 0],
        [0, -far],
      ]) {
        const place = shown.at(a + dx, b + dy);
        if (shown.open[place]) return place;
      }
    return 0;
  }
  /** The place in the middle of the picture. */
  get middle() {
    return this.clearing ? this.island.heart : this.nearest(this.camera.target);
  }
  /** The place in the middle of the pavement, from which every shore is far. */
  get heart() {
    return this.clearing ? this.island.heart : this.nearest(NEAR.target.map(v => v * this.by));
  }
}
