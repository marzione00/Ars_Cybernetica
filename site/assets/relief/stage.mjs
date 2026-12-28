// The stage: what the card must remember of an island, and the order in which its parts are drawn.
import { texture } from './gl.mjs';
import { Finish } from './finish.mjs';
import { Ground, SHAPES } from './ground.mjs';
import { Sea } from './sea.mjs';
import { Smoke } from './smoke.mjs';
import { box, inverse, look, times } from './space.mjs';

const SHADE = 2048; // points of the shadows along each side
const NARROW = 230; // places: a board that is not wider is drawn all in columns
const COLUMNS = 105; // how far from the middle the columns go on a wide board
const BLURRED = 0.7; // points of the picture for each point of the page: fewer than these would be seen
const STAR = 90; // how far the star is put, for the shadows of the smallest island
const SLACK = 0.28; // how much a surface may be behind another without being in its shadow

const SLOW = /swiftshader|llvmpipe|softpipe|software|basic render/i; // programs that imitate a graphics card
/** The name of the card, or of what takes its place. Some browsers tell it only through an extension. */
function cardOf(gl) {
  const name = gl.getParameter(gl.RENDERER);
  const more = /^WebKit/.test(name) && gl.getExtension('WEBGL_debug_renderer_info');
  return more ? gl.getParameter(more.UNMASKED_RENDERER_WEBGL) : name;
}
function shadeOf(gl) {
  const made = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, made);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADE, SHADE);
  for (const [name, value] of [
    ['TEXTURE_MIN_FILTER', 'LINEAR'],
    ['TEXTURE_MAG_FILTER', 'LINEAR'],
    ['TEXTURE_WRAP_S', 'CLAMP_TO_EDGE'],
    ['TEXTURE_WRAP_T', 'CLAMP_TO_EDGE'],
    ['TEXTURE_COMPARE_MODE', 'COMPARE_REF_TO_TEXTURE'],
    ['TEXTURE_COMPARE_FUNC', 'LEQUAL'],
  ])
    gl.texParameteri(gl.TEXTURE_2D, gl[name], gl[value]);
  const frame = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, made, 0);
  return { texture: made, frame };
}

export class Stage {
  /** tones: the colours of what lives, { young, grown, old, ember }. It fails where the browser cannot draw in relief, or
   *  could only do it slowly, unless it is forced. */
  constructor(canvas, camera, tones, forced) {
    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: !forced,
    });
    if (!gl) throw new Error('WebGL2');
    if (!forced && SLOW.test(cardOf(gl))) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      throw new Error('WebGL2');
    }
    Object.assign(this, {
      canvas,
      gl,
      camera,
      tones,
      blur: 0.5,
      passage: 1,
      rise: 0.55,
      cursor: -1,
      things: [],
      veils: [],
    });
    this.sharp = Math.min(devicePixelRatio || 1, 2);
    this.make();
    canvas.addEventListener('webglcontextlost', event => event.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => {
      this.make();
      if (this.island) this.lay(this.island);
      this.restored?.();
    });
  }
  make() {
    const { gl } = this;
    this.finish = new Finish(gl);
    this.sea = new Sea(gl);
    this.smoke = new Smoke(gl);
    this.shade = shadeOf(gl);
    this.grounds = new Map();
    this.kept = {};
    gl.enable(gl.DEPTH_TEST);
  }
  /**
   * The island: { lattice, wide, high, heights, paints, smoke }. For each place four heights (the height, under -5 where
   * there is only sea; how wet it is; a number by chance; nothing) and four bytes of colour (the square roots of red,
   * green and blue, and how much light of its own).
   */
  lay(island) {
    const { gl, kept } = this;
    const { lattice, wide, high, heights, paints } = island;
    this.island = island;
    if (!this.grounds.has(lattice)) this.grounds.set(lattice, new Ground(gl, lattice));
    this.ground = this.grounds.get(lattice);
    if (kept.ground?.wide !== wide || kept.ground.high !== high) {
      for (const one of Object.values(kept)) one.drop();
      kept.ground = texture(gl, wide, high, { kind: 'floats' });
      kept.colors = texture(gl, wide, high);
      kept.states = texture(gl, wide, high);
      kept.glow = texture(gl, wide, high, { smooth: true, mips: true });
      kept.coast = texture(gl, wide, high, { kind: 'heights', smooth: true });
    }
    kept.ground.fill(heights);
    kept.colors.fill(paints);
    kept.coast.fill(Float32Array.from({ length: wide * high }, (_, i) => heights[i * 4]));
  }
  /** Other colours for the same island, in the form of its paints. */
  paint(paints) {
    this.kept.colors.fill(paints);
  }
  /** What lives now: for each place four bytes (now, before, age, trace), and four of the light that it gives. */
  show(states, glow) {
    this.kept.states.fill(states);
    this.kept.glow.fill(glow);
  }
  /** The columns that are drawn: all of them, or those around the point that is looked at. */
  window() {
    const { wide, high, lattice } = this.island;
    if (wide <= NARROW) return { window: [0, 0, wide, high], centre: [0, 0, 1e6], wide: false };
    const { target, away } = this.camera;
    const { row } = SHAPES[lattice];
    const far = COLUMNS * Math.min(1, Math.max(0, 5 - away / COLUMNS));
    const [x, y] = [target[0] + wide / 2, target[2] / row + high / 2];
    const least = [Math.max(0, x - far), Math.max(0, y - far / row)].map(Math.floor);
    const most = [Math.min(wide, x + far + 1), Math.min(high, y + far / row + 1)].map(Math.ceil);
    const many = most.map((v, i) => Math.max(0, v - least[i]));
    return { window: [...least, ...many], centre: [target[0], target[2], far], wide: true };
  }
  /** A card that cannot keep the pace is asked for fewer points. */
  pace(now) {
    const gap = now - (this.before ?? now);
    this.before = now;
    // A longer gap is a pause, and says nothing of the card.
    this.late = gap > 34 && gap < 500 ? (this.late ?? 0) + 1 : Math.max(0, (this.late ?? 0) - 0.5);
    if (this.late < 24 || this.sharp < BLURRED) return;
    this.sharp *= 0.8;
    this.late = 0;
  }
  resize() {
    const { canvas, sharp } = this;
    const [wide, high] = [canvas.clientWidth, canvas.clientHeight].map(v =>
      Math.max(2, Math.round(v * sharp)),
    );
    if (canvas.width !== wide || canvas.height !== high) Object.assign(canvas, { width: wide, height: high });
    this.finish.resize(wide, high);
  }
  /** The values that every program may ask for. */
  values(time, { eye, side, whole }, shade) {
    const { kept, camera, island, passage, rise, cursor, sky, tones } = this;
    const { wide, high, lattice } = island;
    const bound = (unit, { texture }) => ({ unit, texture });
    const { window, centre } = this.window();
    return {
      ...sky,
      ...tones,
      ground: bound(1, kept.ground),
      colors: bound(2, kept.colors),
      states: bound(3, kept.states),
      shadows: bound(4, this.shade),
      glow: bound(5, kept.glow),
      coast: bound(6, kept.coast),
      field: [wide, high, 1 / wide, 1 / high],
      lattice: [SHAPES[lattice].shift, SHAPES[lattice].row],
      window: Int32Array.from(window),
      centre,
      cursor: Int32Array.of(cursor < 0 ? -1 : cursor % wide, cursor < 0 ? -1 : Math.floor(cursor / wide)),
      water: [camera.target[0], 0, camera.target[2], camera.away * 5 + 200],
      right: [side[0], side[4], side[8]],
      above: [side[1], side[5], side[9]],
      hazeFrom: camera.away * 1.05,
      hazeTo: camera.away * 1.6 + 130,
      ...{ view: whole, eye, shade, time, passage, rise },
    };
  }
  /** One picture; time in seconds. */
  draw(time) {
    const { gl, camera, canvas, sky } = this;
    if (gl.isContextLost()) return;
    this.pace(performance.now());
    this.resize();
    const view = camera.view(canvas.width / canvas.height);
    const star = STAR * Math.max(1, this.island.wide / 150);
    const from = camera.target.map((v, i) => v + sky.sun[i] * star);
    const reach = Math.max(24, camera.away * 0.9);
    const shade = times(box(reach, 1, 2.6 * star), look(from, camera.target));
    const values = { ...this.values(time, view, shade), slack: SLACK / (2.6 * star) };
    const { wide } = this.window();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shade.frame);
    gl.viewport(0, 0, SHADE, SHADE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(2, 4);
    const dark = { ...values, view: values.shade };
    this.ground.draw(dark, wide, true);
    for (const one of this.things) one.draw(dark, true);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    this.finish.begin();
    this.sea.behind({ ...values, back: inverse(view.whole) });
    this.ground.draw(values, wide);
    for (const one of this.things) one.draw(values, false);
    this.sea.draw(values);
    if (this.island.smoke) this.smoke.draw(values, this.island.smoke);
    for (const one of this.veils) one(values);
    this.finish.end({ blur: this.blur, bloom: sky.bloom, dim: sky.dim, tint: sky.tint });
  }
}
