// The ground: columns of basalt, one for each place of a board, with six sides or with four. Near the eye the card draws
// each column; farther away, where a column is as large as a point, a carpet with the same heights and the same colours.
import { points, program } from './gl.mjs';
import { LIGHT } from './light.mjs';

/** How the places of a board are arranged: the sides of a column, the shift of the odd rows, the depth of a row. */
export const SHAPES = {
  hexagon: { sides: 6, shift: 0.5, row: Math.sqrt(3) / 2, corner: 1 / Math.sqrt(3) },
  square: { sides: 4, shift: 0, row: 1, corner: Math.SQRT1_2 },
};
const NEAR = {
  hexagon: `ivec2 near(ivec2 c, int k) {     // the neighbour on side k, from the right, turning towards the viewer
  int odd = c.y & 1;
  return c + (k == 0 ? ivec2(1, 0) : k == 1 ? ivec2(odd, 1) : k == 2 ? ivec2(odd - 1, 1)
    : k == 3 ? ivec2(-1, 0) : k == 4 ? ivec2(odd - 1, -1) : ivec2(odd, -1));
}
ivec2 placeAt(vec2 p) {                    // the place that contains a point of the plane
  float r = p.y / lattice.y + field.y * 0.5, q = p.x + field.x * 0.5 - r * 0.5, s = -q - r;
  vec3 whole = floor(vec3(q, r, s) + 0.5), off = abs(whole - vec3(q, r, s));
  if (off.x > off.y && off.x > off.z) whole.x = -whole.y - whole.z;
  else if (off.y > off.z) whole.y = -whole.x - whole.z;
  int row = int(whole.y);
  return ivec2(int(whole.x) + (row - (row & 1)) / 2, row);
}`,
  square: `ivec2 near(ivec2 c, int k) {
  return c + (k == 0 ? ivec2(1, 0) : k == 1 ? ivec2(0, 1) : k == 2 ? ivec2(-1, 0) : ivec2(0, -1));
}
ivec2 placeAt(vec2 p) { return ivec2(floor(p + field.xy * 0.5 + 0.5)); }`,
};
const PLACES = lattice => `
#define SIDES ${SHAPES[lattice].sides}
uniform sampler2D ground, colors, states;  // height, wetness, chance · colour, own light · now, before, age, trace
uniform float passage, rise;
${NEAR[lattice]}
float alive(vec4 s) { return mix(s.g, s.r, passage); }
bool outside(ivec2 c) { return any(lessThan(c, ivec2(0))) || any(greaterThanEqual(c, ivec2(field.xy))); }
float heightOf(ivec2 c) {
  return outside(c) ? -6.0 : texelFetch(ground, c, 0).r + rise * alive(texelFetch(states, c, 0));
}
vec2 middle(ivec2 c) {
  return vec2(float(c.x) + lattice.x * float(c.y & 1) - field.x * 0.5, (float(c.y) - field.y * 0.5) * lattice.y);
}
`;
const GIVEN = 'uniform vec4 field;\nuniform vec2 lattice;\nuniform mat4 view;\n';
const COLUMN = `
layout(location = 0) in vec4 corner;       // corner, ring (0: the middle), side, part: 0 the top, 1 a side, 2 an edge
uniform ivec4 window;                      // the first column and row that are drawn, and how many
uniform vec3 centre;                       // where the eye looks, and how far the columns go
uniform ivec2 cursor;
out vec3 at, normal;
out vec2 inside;
out float open, foot, chance, living, age, trace, wet, pointed;
out vec4 paint;
flat out int part;
void main() {
  ivec2 c = window.xy + ivec2(gl_InstanceID % window.z, gl_InstanceID / window.z);
  vec4 g = texelFetch(ground, c, 0), s = texelFetch(states, c, 0);
  float h = heightOf(c), step = 360.0 / float(SIDES);
  int k = int(corner.x), ring = int(corner.y), side = int(corner.z);
  part = int(corner.w);
  float angle = radians(step * (float(k) + 0.5)), turn = radians(step * float(side + 1));
  float size = ring == 0 ? 0.0 : ring == 1 ? 0.88 : 1.0;
  inside = vec2(cos(angle), sin(angle)) * size;
  float below = part == 0 ? h : min(heightOf(near(c, (side + 1) % SIDES)), h);
  float y = ring < 2 ? h : ring == 2 ? h - 0.09 : below - 0.05;
  vec2 xz = middle(c) + inside * CORNER;
  at = vec3(xz.x, y, xz.y);
  vec3 out3 = vec3(cos(turn), 0, sin(turn));
  normal = part == 0 ? vec3(0, 1, 0) : part == 1 ? out3 : normalize(out3 + vec3(0, 1.1, 0));
  float higher = max(heightOf(near(c, k)), heightOf(near(c, (k + 1) % SIDES))) - h;
  open = ring == 0 ? 1.0 : 1.0 - 0.62 * clamp(higher * 0.8, 0.0, 1.0);
  foot = y - below;
  chance = g.b;
  wet = g.g;
  paint = texelFetch(colors, c, 0);
  paint.rgb *= paint.rgb;                  // kept as square roots, so that dark colours are not coarse
  living = alive(s);
  age = s.b * 255.0;
  trace = s.a * 255.0;
  pointed = c == cursor ? 1.0 : 0.0;
  gl_Position = view * vec4(at, 1.0);
  if (g.r < -5.0 || distance(xz, centre.xy) > centre.z) gl_Position = vec4(2, 2, 2, 1);
}`;
const OWN = `
uniform vec3 young, grown, old, ember;
vec3 toneOf(float years) {
  return mix(mix(young, grown, smoothstep(0.0, 7.0, years)), old, smoothstep(7.0, 40.0, years));
}
`;
// A trace up to 127 is an ember that fades; 255 says that the place is about to change, or that a form in the
// hand of the reader would cover it.
const FACE = `
in vec3 at, normal;
in vec2 inside;
in float open, foot, chance, living, age, trace, wet, pointed;
in vec4 paint;
flat in int part;
out vec4 color;
void main() {
  vec3 n = normalize(normal), own = toneOf(age);
  float grain = fbm(at.xz * 2.3 + at.y * 1.7 + chance * 9.0);
  float shut = part == 1 ? mix(0.22, 1.0, smoothstep(0.0, 1.5, foot)) : open;
  vec3 base = paint.rgb * (0.72 + 0.75 * grain) * (0.82 + 0.4 * chance);
  float band = abs(fract(at.y * 1.3 + chance * 7.0 + grain * 0.5) - 0.5);
  if (part == 1) base *= 1.0 - 0.28 * smoothstep(0.35, 0.5, band);
  if (part == 2) base *= 1.15;
  if (part != 1 && frost > 0.0) base = snowed(base, at.xz, at.y);
  float out1 = length(inside) / 0.88, edge = smoothstep(0.95, 0.62, out1);
  vec3 body = mix(base, own * 0.42 + 0.05, living * (part == 1 ? 0.3 : 0.85));
  vec3 seen = lit(body, n, at, shut, mix(0.16, 0.9, wet), mix(26.0, 90.0, wet));
  float strength = part == 0 ? 0.3 + 0.75 * edge : part == 2 ? 0.75 : 0.34 * smoothstep(-0.1, 0.6, foot);
  seen += own * living * strength;
  float fading = trace < 200.0 ? trace / 127.0 : 0.0, ring = part == 0 ? smoothstep(0.55, 0.85, out1) : 1.0;
  seen += ember * fading * fading * (1.0 - living) * (part == 0 ? 0.24 * edge + 0.03 : 0.03);
  if (trace > 200.0) seen = mix(seen, living > 0.5 ? ember : grown, 0.75 * ring);
  if (pointed > 0.5) seen = mix(seen, ember * 1.3, part == 0 ? ring : 0.6);
  seen += paint.rgb * paint.a * 5.0 * (part == 1 ? 0.4 : 1.0) * (0.75 + 0.18 * sin(time * 0.7 + chance * 6.28));
  color = vec4(distant(seen, at), 1.0);
}`;
const CARPET = `
layout(location = 0) in vec2 corner;
uniform sampler2D coast;                   // the height of the ground, softened
out vec3 at;
void main() {
  at = vec3(corner.x * field.x, texture(coast, corner + 0.5).r, corner.y * field.y * lattice.y);
  gl_Position = view * vec4(at, 1.0);
}`;
const WEAVE = `
in vec3 at;
uniform vec3 centre;
uniform sampler2D coast;
out vec4 color;
void main() {
  if (at.y < -4.5 || distance(at.xz, centre.xy) < centre.z - 1.2) discard;
  ivec2 c = placeAt(at.xz);
  if (outside(c)) discard;
  float size = max(length(dFdx(at.xz)), length(dFdy(at.xz)));   // of a point of the screen, in places
  vec2 uv = onField(at.xz), e = max(1.0, size) * field.zw;
  vec4 g = texelFetch(ground, c, 0), paint = texelFetch(colors, c, 0), s = texelFetch(states, c, 0);
  float dx = texture(coast, uv - vec2(e.x, 0)).r - texture(coast, uv + vec2(e.x, 0)).r;
  float dz = texture(coast, uv - vec2(0, e.y)).r - texture(coast, uv + vec2(0, e.y)).r;
  vec3 n = normalize(vec3(dx, 2.0 * max(1.0, size), dz / lattice.y));
  float joint = smoothstep(0.36, 0.5, distance(at.xz, middle(c))) * smoothstep(0.5, 0.12, size);
  vec3 base = paint.rgb * paint.rgb * (0.82 + 0.4 * g.b) * (1.0 - 0.5 * joint);
  float near = smoothstep(1.4, 0.4, size), living = alive(s) * near;
  vec3 own = toneOf(s.b * 255.0);
  vec3 seen = lit(mix(base, own * 0.42 + 0.05, living * 0.85), n, at, 0.95, mix(0.16, 0.9, g.g), 40.0);
  seen += own * living * (1.0 - joint) * 0.95;
  seen += ember * (s.a < 0.6 ? s.a * s.a : 0.0) * (1.0 - s.r) * near * 0.8;
  seen += textureLod(glow, uv, log2(max(size, 1.0))).rgb * (1.0 - near) * 1.15;
  seen += base * paint.a * 4.0;
  color = vec4(distant(seen, at), 1.0);
}`;
const NOTHING = 'void main() {}';
const FINE = 300; // parts of the carpet along each side

/** The points of one column: the top, the edge, the sides. */
function outline(sides) {
  const list = [];
  for (let k = 0; k < sides; k++) {
    const next = (k + 1) % sides;
    const band = (from, to, part) => {
      const [a, b, c, d] = [
        [k, from],
        [next, from],
        [next, to],
        [k, to],
      ].map(point => [...point, k, part]);
      list.push(a, b, c, a, c, d);
    };
    list.push([0, 0, 0, 0], [next, 1, 0, 0], [k, 1, 0, 0]);
    band(1, 2, 2);
    band(2, 3, 1);
  }
  return new Float32Array(list.flat());
}
function woven() {
  const list = [];
  const at = v => v / FINE - 0.5;
  for (let y = 0; y < FINE; y++)
    for (let x = 0; x < FINE; x++) {
      const [a, b, c, d] = [
        [at(x), at(y)],
        [at(x + 1), at(y)],
        [at(x + 1), at(y + 1)],
        [at(x), at(y + 1)],
      ];
      list.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  return new Float32Array(list);
}

export class Ground {
  constructor(gl, lattice) {
    this.gl = gl;
    const { sides, corner } = SHAPES[lattice];
    const places = GIVEN + PLACES(lattice);
    const column = `#define CORNER ${corner.toFixed(7)}\n${places}${COLUMN}`;
    const seen = LIGHT + OWN;
    this.columns = program(gl, column, seen + FACE);
    this.columnsDark = program(gl, column, NOTHING);
    this.carpet = program(gl, GIVEN + CARPET, seen + PLACES(lattice) + WEAVE);
    this.carpetDark = program(gl, GIVEN + CARPET, NOTHING);
    const shape = outline(sides);
    this.column = gl.createVertexArray();
    gl.bindVertexArray(this.column);
    points(gl, shape, 4, [[0, 4, 0]]);
    this.corners = shape.length / 4;
  }
  /** Draws the columns of the window, and beyond them the carpet, if the board is wide. dark: only for the shadows. */
  draw(values, wide, dark = false) {
    const { gl } = this;
    const by = dark ? this.columnsDark : this.columns;
    by.use();
    by.set(values);
    gl.bindVertexArray(this.column);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, this.corners, values.window[2] * values.window[3]);
    if (wide) this.lay(values, dark);
  }
  lay(values, dark) {
    const { gl } = this;
    if (!this.cloth) {
      this.cloth = gl.createVertexArray();
      gl.bindVertexArray(this.cloth);
      points(gl, woven(), 2, [[0, 2, 0]]);
    }
    const by = dark ? this.carpetDark : this.carpet;
    by.use();
    by.set(values);
    gl.bindVertexArray(this.cloth);
    gl.drawArrays(gl.TRIANGLES, 0, FINE * FINE * 6);
  }
}
