// The board of the game in relief: the island, the colonies that are born and die, the clouds, what passes in the air
// when a turn ends. It offers the page the same things as the flat board of flat.mjs, for the browsers that can.
import { el, still } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { film, inSight } from '../play/page.mjs';
import { Bodies } from '../relief/bodies.mjs';
import { Camera, handle } from '../relief/camera.mjs';
import { Clouds } from '../relief/clouds.mjs';
import { rgb, skyOf } from '../relief/light.mjs';
import { Stage } from '../relief/stage.mjs';
import { SHAPES } from './creatures.mjs';
import { MIDDLES, columnAt, land, territory } from './land.mjs';
import { PLACES, VOLCANO } from './rules.mjs';
import { BREATH, FLIGHT, GROWTH, colonies, epidemic, exhaled, reeds, seeds } from './scenery.mjs';
import { cleared, deserted, settle } from './settlers.mjs';

const SEEN = { target: [0, 0, 0], away: 150, yaw: 0.36, pitch: 0.8 };
const LIMITS = [16, 420];
const ISLAND = [88, 66]; // columns that the whole island takes on the picture, in width and in height
const [ANGLE, NARROWER] = [0.5, 0.625]; // of the eye, on a wide picture and on a narrow one
const HIGHEST = 14; // of the island, in columns
const CLOUDY = 7; // units of clouds that cover the sky
const TONES = { young: [1, 1, 1], grown: [1, 1, 1], old: [1, 1, 1], ember: rgb('#f2b648') };
const LIGHTS = {
  offered: { color: rgb('#f2b648'), share: 0.9, own: 0.2 },
  chosen: { color: rgb('#f5faf6'), share: 0.9, own: 0.22, raised: true },
  told: { color: rgb('#9ff5c4'), share: 0.8, own: 0.14, raised: true },
  sick: { color: rgb('#ff4a36'), share: 0.9, own: 0.26 },
};

export class Relief {
  /** pick(place): a territory has been touched; point(place): the sign of the keyboard has moved to it. forced: also
   *  where the browser warns that it will be slow. */
  constructor({ pick, point }, forced) {
    this.node = el('canvas', {
      class: 'board',
      tabindex: '0',
      role: 'application',
      'aria-label': it`L’isola. Le frecce spostano il segno da un territorio all’altro, Invio lo sceglie, le frecce con Maiuscole girano la vista`,
    });
    Object.assign(this, {
      pick,
      point,
      cursor: null,
      marks: {},
      posts: deserted(),
      flights: [],
      breath: -Infinity,
    });
    this.camera = new Camera(SEEN, LIMITS, ANGLE);
    this.stage = new Stage(this.node, this.camera, TONES, forced);
    this.stage.blur = 0.5;
    this.stage.restored = () => this.furnish();
    this.furnish();
    this.awake = film(() => this.frame());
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
    const { stage } = this;
    this.bodies = new Bodies(stage.gl, SHAPES);
    this.clouds = new Clouds(stage.gl);
    stage.things = [this.bodies];
    stage.veils = [
      values => {
        const amount = Math.min(1, (this.match?.clouds ?? 0) / CLOUDY);
        if (amount > 0.05) this.clouds.draw(values, amount, [17, 38, 62]);
      },
    ];
    this.changed = true;
  }
  dress() {
    this.stage.sky = { ...skyOf(document.documentElement.dataset.theme === 'chiaro') };
    if (this.match) this.awake();
  }
  /** Shows a match. marks: { offered, chosen, told }, lists of territories; seeds: from which territory each new colony
   *  comes, { from, to }. */
  show(match, marks = {}, seeds = []) {
    const now = performance.now();
    const start = !this.match;
    const moves = !still() && !start;
    Object.assign(this, { match, marks });
    this.paint();
    this.flights = moves ? seeds.map(seed => ({ ...seed, at: now })) : [];
    const late = this.flights.length ? FLIGHT : 0;
    settle(this.posts, match, moves ? now + late : -Infinity);
    this.changed = true;
    this.awake();
  }
  /** Another match begins: nobody is on the island yet. */
  fresh() {
    Object.assign(this, { posts: deserted(), match: null, cursor: null, breath: -Infinity });
  }
  /** The ground with the lights of the paths. */
  paint() {
    const { match, marks, cursor } = this;
    const lights = PLACES.map(() => null);
    if (match.sick) lights[match.sick.place] = LIGHTS.sick;
    for (const kind of ['told', 'offered', 'chosen'])
      for (const place of marks[kind] ?? []) lights[place] = LIGHTS[kind];
    if (cursor !== null) lights[cursor] = { ...(lights[cursor] ?? LIGHTS.told), raised: true };
    this.island = land(match.grounds, lights);
    this.stage.lay(this.island);
    this.stage.show(new Uint8Array(this.island.shine.length), this.island.shine);
  }
  /** The end of a turn: every colony gives off what it leaves in the air. */
  exhale() {
    if (still()) return;
    this.breath = performance.now();
    this.exhaling = this.posts.map(list => list.map(one => (one?.dead === null ? one.species : null)));
    this.awake();
  }

  frame() {
    const now = performance.now();
    const moving =
      cleared(this.posts, now, GROWTH) || this.flights.some(({ at }) => now - at < FLIGHT + GROWTH);
    const breathing = now - this.breath < BREATH;
    if (this.changed || moving || breathing || this.busy) {
      const { island, match } = this;
      this.bodies.place([
        ...colonies(island, this.posts, now),
        ...reeds(island, match.grounds),
        ...seeds(this.flights, now),
        ...(breathing ? exhaled(island, this.exhaling, (now - this.breath) / BREATH) : []),
        ...epidemic(island, match.sick),
      ]);
    }
    this.busy = moving || breathing;
    this.changed = false;
    const travels = this.camera.move(now);
    this.stage.draw(still() ? 0 : now / 1000);
    return inSight(this.node) && (travels || this.busy || !still());
  }

  // ---- The hands of the reader
  /** The territory under a pointer: its ray is followed until it goes below the ground. */
  under({ clientX, clientY }) {
    const { node, camera } = this;
    const { heights } = this.island;
    const box = node.getBoundingClientRect();
    const { eye, way } = camera.ray(clientX - box.left, clientY - box.top, box.width, box.height);
    for (let d = Math.max(0, (HIGHEST - eye[1]) / way[1]); d < camera.away * 8; d += 0.15) {
      const [x, y, z] = eye.map((v, i) => v + way[i] * d);
      if (y < -1) return null;
      const column = columnAt(x, z);
      if (column !== null && y <= Math.max(0, heights[column * 4])) return territory(column);
    }
    return null;
  }
  key(event) {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (step && event.shiftKey) this.camera.turn(-step[0] * 0.12, step[1] * 0.08);
    else if (step) this.go(step);
    else if ((event.key === 'Enter' || event.key === ' ') && this.cursor !== null) this.pick(this.cursor);
    else return;
    event.preventDefault();
    this.awake();
  }
  /** Moves the sign to the territory that is nearest in a direction of the picture. */
  go([dx, dy]) {
    const { yaw } = this.camera;
    const way = [dx * Math.cos(yaw) + dy * Math.sin(yaw), dy * Math.cos(yaw) - dx * Math.sin(yaw)];
    const from = MIDDLES[this.cursor ?? VOLCANO];
    let [found, least] = [this.cursor ?? VOLCANO, Infinity];
    MIDDLES.forEach(([x, z], place) => {
      const [u, v] = [x - from[0], z - from[1]];
      const along = u * way[0] + v * way[1];
      const cost = Math.hypot(u, v) + 1.5 * Math.abs(u * way[1] - v * way[0]);
      if (along > 1 && cost < least) [found, least] = [place, cost];
    });
    this.cursor = found;
    this.point(found);
    this.paint();
  }
  approach(by) {
    this.camera.approach(by);
    this.awake();
  }
  /** The whole island, as large as it can be. room: what is free on the page, { left, right, top, foot }, in pixels. */
  whole({ left, right, top, foot }, softly = !still()) {
    const { clientWidth: wide, clientHeight: high } = this.node;
    const scale = Math.min((right - left) / ISLAND[0], (foot - top) / ISLAND[1]);
    const angle = wide < high ? NARROWER : ANGLE;
    const eye = new Camera({ ...SEEN, away: high / (scale * angle) }, LIMITS, angle);
    eye.shift((left + right - wide) / 2 / high, (top + foot - high) / 2 / high);
    this.camera.go({ target: eye.target, away: eye.away, yaw: SEEN.yaw, pitch: SEEN.pitch }, softly);
    this.awake();
  }
}
