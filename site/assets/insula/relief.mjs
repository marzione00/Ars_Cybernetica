// The island in relief: its columns, what grows on them, who walks there, the sea and the smoke. It offers the page the
// same things as the flat drawing of flat.mjs, for the browsers that can.
import { el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { film, inSight } from '../play/page.mjs';
import { Bodies } from '../relief/bodies.mjs';
import { Camera, handle } from '../relief/camera.mjs';
import { SHAPES } from '../relief/ground.mjs';
import { rgb, skyOf } from '../relief/light.mjs';
import { Stage } from '../relief/stage.mjs';
import { SEA, SHORE } from './land.mjs';
import { paint } from './paints.mjs';
import { beasts, plants, thrown } from './scenery.mjs';
import { MOVING, ROOTED } from './shapes.mjs';

const SEEN = { yaw: 0.36, pitch: 0.72 };
const ANGLE = 0.5;
const NARROWER = 0.625; // of the angle, on a narrow picture
const TONES = { young: [1, 1, 1], grown: [1, 1, 1], old: [1, 1, 1], ember: rgb('#f2b648') };
const ERUPTS = 2200; // milliseconds
const SHAKE = 0.5; // columns, when the volcano wakes up
const { row: ROW, shift: SHIFT } = SHAPES.hexagon;

/** The sheet of columns as the stage lays it; the colours are those of the world at this moment. */
function sheet({ land }) {
  const { wide, high, list, mouth, radius } = land;
  const heights = new Float32Array(wide * high * 4);
  for (let i = 0; i < wide * high; i++) heights.set([SEA, 1, 0.5, 0], i * 4);
  for (const { column, kind, height, uneven } of list)
    heights.set([height, kind === SHORE ? 0.85 : 0.1, uneven, 0], column * 4);
  const { x, z, height } = list[mouth[0]];
  return {
    ...{ lattice: 'hexagon', wide, high, heights, paints: new Uint8Array(wide * high * 4) },
    smoke: { mouth: [x, height, z], wind: [radius * 0.5, 5, -radius * 0.35], column: [radius * 0.7, 2.4] },
  };
}

export class Relief {
  /** pick(place): a place of the island has been touched. forced: also where the browser warns that it will be slow. */
  constructor({ pick }, forced) {
    this.node = el('canvas', {
      class: 'board',
      tabindex: '0',
      role: 'application',
      'aria-label': it`L’isola in rilievo. Le frecce girano la vista, più e meno la avvicinano e la allontanano`,
    });
    Object.assign(this, { from: new Map(), erupted: -Infinity });
    this.camera = new Camera({ target: [0, 0, 0], away: 90, ...SEEN }, [12, 260], ANGLE);
    this.stage = new Stage(this.node, this.camera, TONES, forced);
    this.stage.blur = 0.5;
    this.stage.restored = () => this.furnish();
    this.furnish();
    this.awake = film(now => this.frame(now));
    handle(this.node, this.camera, {
      tap: event => {
        const place = this.under(event);
        if (place !== null) pick(place);
      },
      stroke: () => false,
      hover: () => {},
      changed: this.awake,
    });
    this.node.addEventListener('keydown', event => this.key(event));
    this.dress();
  }
  /** What the card must be given again when it has forgotten everything. */
  furnish() {
    const { gl } = this.stage;
    this.rooted = new Bodies(gl, ROOTED);
    this.moving = new Bodies(gl, MOVING);
    this.stage.things = [this.rooted, this.moving];
    this.changed = true;
  }
  dress() {
    this.stage.sky = { ...skyOf(document.documentElement.dataset.theme === 'chiaro') };
    if (this.world) this.awake();
  }
  /** Shows the island as it is now. from: where the goats and the dogs were before; lasts: how long they take to arrive,
   *  in milliseconds. */
  show(world, from = new Map(), lasts = 0) {
    if (this.world?.land !== world.land) {
      this.island = sheet(world);
      this.stage.lay(this.island);
      this.glow = new Uint8Array(this.island.paints.length);
      this.states = new Uint8Array(this.island.paints.length);
    }
    Object.assign(this, { world, from, lasts: still() ? 0 : lasts, at: performance.now(), changed: true });
    this.awake();
  }
  /** The volcano wakes up. */
  erupt() {
    if (!still()) this.erupted = performance.now();
  }
  /** Gives the card what has changed since the last season. */
  renew() {
    const { world, island, glow, states, stage } = this;
    paint(world, island.paints, glow);
    stage.paint(island.paints);
    stage.show(states, glow);
    this.rooted.place(plants(world));
    this.changed = false;
  }
  frame(now) {
    if (this.changed) this.renew();
    const { world, from, camera } = this;
    const t = this.lasts ? Math.min(1, (performance.now() - this.at) / this.lasts) : 1;
    const seconds = still() ? 0 : now / 1000;
    const wakes = (now - this.erupted) / ERUPTS;
    const erupts = wakes >= 0 && wakes < 1;
    this.moving.place([...beasts(world, from, t, seconds), ...(erupts ? thrown(world, wakes) : [])]);
    const travels = camera.move(now);
    const { target } = camera;
    if (erupts)
      camera.target = target.map((v, i) => v + SHAKE * (1 - wakes) ** 2 * Math.sin(now * (0.06 + 0.017 * i)));
    this.stage.draw(seconds);
    camera.target = target;
    return inSight(this.node) && (travels || t < 1 || erupts || !still());
  }

  // ---- The hands of the reader
  /** The place under a pointer: its ray is followed until it goes below the ground. */
  under({ clientX, clientY }) {
    const { node, camera, world } = this;
    const { wide, high, list, place, mouth } = world.land;
    const box = node.getBoundingClientRect();
    const { eye, way } = camera.ray(clientX - box.left, clientY - box.top, box.width, box.height);
    const top = list[mouth[0]].height + 2;
    for (let d = Math.max(0, (top - eye[1]) / way[1]); d < camera.away * 8; d += 0.15) {
      const [x, y, z] = eye.map((v, i) => v + way[i] * d);
      if (y < -1) return null;
      const b = Math.round(z / ROW + high / 2);
      const a = Math.round(x + wide / 2 - SHIFT * (b & 1));
      if (a < 0 || b < 0 || a >= wide || b >= high) continue;
      const found = place[b * wide + a];
      if (found >= 0 && y <= list[found].height) return found;
    }
    return null;
  }
  key(event) {
    const turn = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    const near = { '+': 0.85, '-': 1.18 }[event.key];
    if (turn) this.camera.turn(-turn[0] * 0.12, turn[1] * 0.08);
    else if (near) this.camera.approach(near);
    else return;
    event.preventDefault();
    this.awake();
  }
  approach(by) {
    this.camera.approach(by);
    this.awake();
  }
  /** The whole island, as large as it can be. room: what is free on the page, { left, right, top, foot }, in pixels. */
  whole({ left, right, top, foot }, softly = !still()) {
    const { clientWidth: wide, clientHeight: high } = this.node;
    const { radius } = this.world.land;
    const scale = Math.min((right - left) / (2.15 * radius), (foot - top) / (1.75 * radius));
    const angle = wide < high ? NARROWER : ANGLE;
    const eye = new Camera({ target: [0, 1.5, 0], away: high / (scale * angle), ...SEEN }, [12, 400], angle);
    eye.shift((left + right - wide) / 2 / high, (top + foot - high) / 2 / high);
    this.camera.go({ target: eye.target, away: eye.away, ...SEEN }, softly);
    this.awake();
  }
}
