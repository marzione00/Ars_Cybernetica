// What stands on the ground. A body is a shape drawn many times; each copy has its place, its size, its turn, its colour.
import { points, program } from './gl.mjs';
import { LIGHT } from './light.mjs';

const EACH = 12; // numbers for each copy
const SHAPE = `
layout(location = 0) in vec3 point;
layout(location = 1) in vec3 way;
layout(location = 2) in vec4 where;        // place, size
layout(location = 3) in vec4 how;          // turn, tilt, stretch, beat: a number by chance, zero for what is still
layout(location = 4) in vec4 tint;         // colour, own light
uniform mat4 view;
uniform float time;
out vec3 at, normal;
out vec4 paint;
vec3 leant(vec3 p, float a) { return vec3(p.x * cos(a) + p.y * sin(a), p.y * cos(a) - p.x * sin(a), p.z); }
vec3 turnedBy(vec3 p, float a) { return vec3(p.x * cos(a) + p.z * sin(a), p.y, p.z * cos(a) - p.x * sin(a)); }
void main() {
  float moves = step(0.001, how.w), phase = how.w * 6.28;
  float sway = how.y + 0.05 * moves * sin(time * 1.3 + phase), breath = 1.0 + 0.035 * moves * sin(time * 1.7 + phase);
  vec3 p = turnedBy(leant(point * vec3(1, how.z, 1) * breath, sway), how.x);
  at = where.xyz + p * where.w;
  normal = normalize(turnedBy(leant(way * vec3(1, 1.0 / how.z, 1), sway), how.x));
  paint = tint;
  gl_Position = view * vec4(at, 1.0);
}`;
const SOFT = '0.4'; // how much light passes through a body
const SKIN = `
in vec3 at, normal;
in vec4 paint;
out vec4 color;
void main() {
  vec3 n = normalize(normal), v = normalize(eye - at);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 2.2);
  vec3 base = paint.rgb * (0.8 + 0.4 * fbm(at.xz * 6.0 + at.y * 5.0));
  float behind = 0.35 * pow(max(dot(-v, sun), 0.0), 3.0) + 0.25 * (0.5 - 0.5 * dot(n, sun));
  vec3 seen = lit(base, n, at, 1.0, 0.45, 48.0);
  seen += base * sunColor * ${SOFT} * behind * shadowed(at + n * 0.05, 0.5);
  seen += paint.rgb * ((0.12 + 0.6 * rim) * ${SOFT} + paint.a * 3.2);
  color = vec4(distant(seen, at), 1.0);
}`;
const STILL = { size: 1, turn: 0, tilt: 0, stretch: 1, beat: 0, own: 0 };

export class Bodies {
  /** shapes: for each name, the function that makes its triangles. */
  constructor(gl, shapes) {
    this.gl = gl;
    this.skin = program(gl, SHAPE, LIGHT + SKIN);
    this.dark = program(gl, SHAPE, 'void main() {}');
    this.sets = Object.fromEntries(Object.entries(shapes).map(([name, make]) => [name, this.kept(make())]));
  }
  kept(shape) {
    const { gl } = this;
    const array = gl.createVertexArray();
    gl.bindVertexArray(array);
    points(gl, new Float32Array(shape.flat(2)), 6, [
      [0, 3, 0],
      [1, 3, 3],
    ]);
    const copies = points(gl, new Float32Array(EACH), EACH, [
      [2, 4, 0, 1],
      [3, 4, 4, 1],
      [4, 4, 8, 1],
    ]);
    gl.bindVertexArray(null);
    return { array, copies, points: shape.length, many: 0 };
  }
  /** copies: a list of { shape, at: [x, y, z], color: [r, g, b] }, and what in STILL is different. */
  place(copies) {
    const { gl, sets } = this;
    const lists = Object.fromEntries(Object.keys(sets).map(name => [name, []]));
    for (const one of copies) {
      const { shape, at, color, size, turn, tilt, stretch, beat, own } = { ...STILL, ...one };
      lists[shape].push(...at, size, turn, tilt, stretch, beat, ...color, own);
    }
    for (const [name, list] of Object.entries(lists)) {
      sets[name].many = list.length / EACH;
      if (!list.length) continue;
      gl.bindBuffer(gl.ARRAY_BUFFER, sets[name].copies);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.DYNAMIC_DRAW);
    }
  }
  /** dark: only what is needed for the shadows. */
  draw(values, dark) {
    const { gl } = this;
    const by = dark ? this.dark : this.skin;
    by.use();
    by.set(values);
    for (const { array, points: each, many } of Object.values(this.sets)) {
      if (!many) continue;
      gl.bindVertexArray(array);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, each, many);
    }
  }
}
