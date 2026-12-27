// The eye of the reader: where it is, what it looks at, how the fingers, the mouse and the keys move it.
import { carried, inverse, lens, look, times, toward } from './space.mjs';

const LOWEST = 0.16;
const HIGHEST = 1.45;
const TAP = 8; // pixels: a finger that moves less has only touched
const GLIDE = 1100; // milliseconds from a place to another

export class Camera {
  /** at: { target: [x, y, z], away, yaw, pitch }; limits: the least and the greatest distance. */
  constructor(at, limits, angle = 0.55) {
    Object.assign(this, structuredClone(at), { limits, angle, going: null });
  }
  /** The view on a picture, given its width over its height. */
  view(shape) {
    const { target, away, yaw, pitch, angle } = this;
    const flat = Math.cos(pitch) * away;
    const eye = [
      target[0] + Math.sin(yaw) * flat,
      target[1] + Math.sin(pitch) * away,
      target[2] + Math.cos(yaw) * flat,
    ];
    const side = look(eye, target);
    const wide = shape < 1 ? angle * 1.25 : angle;
    return { eye, side, whole: times(lens(wide, shape, Math.max(0.5, away * 0.05), away * 8 + 400), side) };
  }
  turn(dx, dy) {
    this.going = null;
    this.yaw -= dx;
    this.pitch = Math.min(HIGHEST, Math.max(LOWEST, this.pitch + dy));
  }
  approach(by) {
    this.going = null;
    this.away = Math.min(this.limits[1], Math.max(this.limits[0], this.away * by));
  }
  /** Moves what is looked at along the ground, by parts of the height of the picture. */
  shift(dx, dy) {
    this.going = null;
    const by = this.away * this.angle;
    const [c, s, deep] = [Math.cos(this.yaw), Math.sin(this.yaw), dy / Math.sin(this.pitch)];
    this.target[0] -= (dx * c + deep * s) * by;
    this.target[2] -= (deep * c - dx * s) * by;
  }
  /** Goes to another place, softly or at once. */
  go(to, softly) {
    const from = structuredClone({ target: this.target, away: this.away, yaw: this.yaw, pitch: this.pitch });
    this.going = { from, to: { ...from, ...to }, start: performance.now(), lasts: softly ? GLIDE : 1 };
  }
  /** One frame of the way; it says whether there is still some to go. */
  move(now) {
    if (!this.going) return false;
    const { from, to, start, lasts } = this.going;
    const t = Math.min(1, Math.max(0, (now - start) / lasts));
    const s = t * t * (3 - 2 * t);
    for (const key of ['away', 'yaw', 'pitch']) this[key] = from[key] + (to[key] - from[key]) * s;
    this.target = from.target.map((v, i) => v + (to.target[i] - v) * s);
    if (t === 1) this.going = null;
    return t < 1;
  }
  /** Where a point of the island falls on a picture of a given size, and whether it is in front of the eye. */
  seen(point, wide, high) {
    const [x, y, , w] = carried(this.view(wide / high).whole, point);
    return [((x / w) * 0.5 + 0.5) * wide, (0.5 - (y / w) * 0.5) * high, w > 0];
  }
  /** The ray that starts from the eye through a point of the picture. */
  ray(px, py, wide, high) {
    const { eye, whole } = this.view(wide / high);
    const [x, y, z, w] = carried(inverse(whole), [(px / wide) * 2 - 1, 1 - (py / high) * 2, 1]);
    return { eye, way: toward(eye, [x / w, y / w, z / w]) };
  }
}
/**
 * The pointers on a canvas: one turns the view, two move it and approach it, the wheel approaches. tap(event) when one
 * only touches; stroke(event, first) takes for itself the movements of one pointer, if it answers true to the first;
 * hover(event) when nothing is pressed; changed() after every movement of the view.
 */
export function handle(canvas, camera, { tap, stroke, hover, changed }) {
  const fingers = new Map();
  let [travelled, spread, drawing] = [0, 0, false];
  const two = (dx, dy, high) => {
    const [a, b] = [...fingers.values()];
    const now = Math.hypot(a[0] - b[0], a[1] - b[1]);
    if (spread) camera.approach(spread / now);
    spread = now;
    camera.shift(dx / 2 / high, dy / 2 / high);
  };
  canvas.addEventListener('pointerdown', event => {
    canvas.setPointerCapture(event.pointerId);
    fingers.set(event.pointerId, [event.clientX, event.clientY]);
    [travelled, spread] = [0, 0];
    drawing = fingers.size === 1 && event.button === 0 && !event.shiftKey && Boolean(stroke(event, true));
  });
  canvas.addEventListener('pointermove', event => {
    const before = fingers.get(event.pointerId);
    if (!before) return hover(event);
    const [dx, dy] = [event.clientX - before[0], event.clientY - before[1]];
    fingers.set(event.pointerId, [event.clientX, event.clientY]);
    travelled += Math.abs(dx) + Math.abs(dy);
    const high = canvas.clientHeight;
    if (fingers.size > 1) two(dx, dy, high);
    else if (drawing) return stroke(event, false);
    else if (event.shiftKey || event.buttons === 2) camera.shift(dx / high, dy / high);
    else camera.turn(dx * 0.006, dy * 0.005);
    return changed();
  });
  const leave = event => {
    const only = fingers.size === 1;
    if (!fingers.delete(event.pointerId)) return;
    if (only && !drawing && travelled < TAP && event.type === 'pointerup' && event.button === 0) tap(event);
    [spread, drawing] = [0, false];
  };
  canvas.addEventListener('pointerup', leave);
  canvas.addEventListener('pointercancel', leave);
  canvas.addEventListener('contextmenu', event => event.preventDefault());
  canvas.addEventListener(
    'wheel',
    event => {
      event.preventDefault();
      camera.approach(Math.exp(event.deltaY * 0.0012));
      changed();
    },
    { passive: false },
  );
}
