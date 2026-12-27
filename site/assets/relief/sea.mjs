// The sea around the island and the sky behind it. The sea is one sheet: where the ground lies just below, it lets the
// stones show through, and along the shore its algae shine.
import { program, sheet, through } from './gl.mjs';
import { LIGHT } from './light.mjs';

const WIDE = `
layout(location = 0) in vec2 corner;
uniform mat4 view;
uniform vec4 water;                        // the middle of the sheet, and how far it goes
out vec3 at;
void main() {
  at = vec3(water.x + corner.x * water.w, water.y, water.z + corner.y * water.w);
  gl_Position = view * vec4(at, 1.0);
}`;
const WATER = `
in vec3 at;
uniform sampler2D coast;
uniform vec3 deep, shallow, foam;
out vec4 color;
float swell(vec2 p) {
  return fbm(p * 0.35 + vec2(time * 0.10, time * 0.06)) + 0.55 * fbm(p * 1.1 - vec2(time * 0.16, -time * 0.09))
    + 0.2 * noise(p * 4.0 + time * 0.5);
}
void main() {
  vec2 p = at.xz, uv = onField(p);
  float e = 0.12, h = swell(p);
  float calm = 1.1 / (1.0 + 0.012 * length(eye - at));          // far away the waves are finer than a point
  vec3 n = normalize(vec3((h - swell(p + vec2(e, 0))) * calm, 1.0, (h - swell(p + vec2(0, e))) * calm));
  float off = length(max(abs(uv - 0.5) - 0.5, 0.0));
  float bottom = mix(texture(coast, uv).r, -6.0, clamp(off * 9.0, 0.0, 1.0)), depth = max(-bottom, 0.0);
  vec3 v = normalize(eye - at), r = reflect(-v, n);
  float glance = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0), s = shadowed(at + vec3(0, 0.05, 0), 0.0);
  vec3 body = mix(shallow, deep, smoothstep(0.0, 2.6, depth)) * (0.55 + 0.45 * s);
  vec3 seen = mix(body, mix(haze * 1.1, skyColor * 1.6, clamp(r.y * 1.4, 0.0, 1.0)), glance);
  float star = max(dot(r, sun), 0.0);
  seen += sunColor * s * vec3(1.0, 0.78, 0.55) * (0.42 * pow(star, 190.0) + 0.03 * pow(star, 14.0));
  vec2 mirrored = p + n.xz * 1.6 - normalize(v.xz + 1e-4) * 1.4;
  seen += textureLod(glow, onField(mirrored), 2.6).rgb * glowing * (0.28 + 0.96 * glance);
  float shore = exp(-depth * 1.5) * smoothstep(-6.0, -3.0, bottom);
  float wave = sin(depth * 5.0 - time * 0.6 + fbm(p * 0.9) * 5.0);
  float line = smoothstep(0.62, 0.95, wave * 0.5 + 0.5 * fbm(p * 2.4 + time * 0.05) + 0.15);
  seen += foam * (shore * line * 0.55 + pow(shore, 5.0) * 0.18);
  float solid = clamp(0.5 + depth * 0.55 + glance * 0.5 + shore * line * 0.4, 0.0, 1.0);
  color = vec4(distant(seen, at), solid);
}`;
const BEHIND = `
layout(location = 0) in vec2 corner;
out vec2 spot;
void main() { spot = corner; gl_Position = vec4(corner, 0.9999, 1.0); }`;
const SKY = `
in vec2 spot;
uniform mat4 back;
uniform vec3 top;
uniform float starry;
out vec4 color;
void main() {
  vec4 p = back * vec4(spot, 1.0, 1.0);
  vec3 way = normalize(p.xyz / p.w - eye);
  float up = clamp(way.y, 0.0, 1.0), near = max(dot(way, sun), 0.0), side = atan(way.x, way.z);
  vec3 seen = mix(haze, top, smoothstep(0.0, 0.42, up)) + halo(way);
  seen += sunColor * vec3(1.0, 0.7, 0.45) * (0.4 * pow(near, 60.0) + 1.6 * smoothstep(0.99935, 0.9997, near));
  float veil = fbm(vec2(side * 3.0, way.y * 11.0) + time * 0.004);
  seen += haze * 0.55 * smoothstep(0.42, 0.75, veil) * exp(-up * 7.0) * smoothstep(0.0, 0.05, up);
  vec2 cell = floor(vec2(side, way.y) * 210.0);
  float star = step(0.9972, hash(cell)) * smoothstep(0.06, 0.4, up) * (0.35 + 0.65 * hash(cell + 3.0));
  color = vec4(seen + vec3(0.7, 0.9, 0.8) * star * starry, 1.0);
}`;

export class Sea {
  constructor(gl) {
    this.gl = gl;
    this.water = program(gl, WIDE, LIGHT + WATER);
    this.sky = program(gl, BEHIND, LIGHT + SKY);
    this.sheet = sheet(gl);
  }
  behind(values) {
    this.sky.use();
    this.sky.set(values);
    this.gl.depthMask(false);
    this.sheet.draw();
    this.gl.depthMask(true);
  }
  draw(values) {
    this.water.use();
    this.water.set(values);
    through(this.gl, () => this.sheet.draw());
  }
}
