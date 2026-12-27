// The smoke of the volcano: soft clouds that rise, spread and turn with the wind, lit from below by the lava.
import { program, through } from './gl.mjs';
import { LIGHT } from './light.mjs';

const CLOUDS = 60;
const PUFF = `
uniform mat4 view;
uniform vec3 mouth, right, above, wind;
uniform vec2 column;                       // how high it rises, and how wide it is at the mouth
uniform float time;
out vec2 spot;
out float life, chance;
out vec3 at;
float chanceOf(float n) { return fract(sin(n * 91.17) * 43758.5453); }
void main() {
  float id = float(gl_InstanceID);
  chance = chanceOf(id + 1.0);
  life = fract(id / ${CLOUDS}.0 + time * 0.02);
  spot = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  float size = column.y * mix(0.35, 2.5, pow(life, 0.8)) * (0.7 + 0.6 * chance), a = chance * 40.0 + life * 1.2;
  vec2 turned = mat2(cos(a), sin(a), -sin(a), cos(a)) * spot;
  vec3 aside = vec3(chanceOf(id * 3.1) - 0.5, 0, chanceOf(id * 5.3) - 0.5) * column.y * (0.4 + 2.0 * life);
  at = mouth + vec3(0, column.x * pow(life, 0.85), 0) + wind * life * life + aside;
  gl_Position = view * vec4(at + (right * turned.x + above * turned.y) * size, 1.0);
}`;
const VEIL = `
in vec2 spot;
in float life, chance;
in vec3 at;
out vec4 color;
void main() {
  float body = fbm(spot * 1.7 + chance * 31.0 + time * 0.03);
  float solid = smoothstep(1.0, 0.15, length(spot) + (body - 0.45) * 0.95);
  solid *= smoothstep(0.0, 0.06, life) * (1.0 - smoothstep(0.45, 1.0, life)) * 0.34;
  float side = clamp(0.5 + 0.5 * dot(normalize(vec3(spot, 0.4)), normalize(vec3(-sun.x, sun.y + 0.3, 0.2))), 0.0, 1.0);
  vec3 seen = vec3(0.55) * (0.5 + 0.8 * body) * (skyColor * 1.3 + sunColor * side * 0.5);
  seen += vec3(1.76, 0.46, 0.09) * exp(-life * 9.0);
  color = vec4(distant(seen, at), solid);
}`;
/** where: { mouth, wind, column: [how high, how wide] }. */
export class Smoke {
  constructor(gl, where) {
    Object.assign(this, { gl, where });
    this.veil = program(gl, PUFF, LIGHT + VEIL);
    this.none = gl.createVertexArray();
  }
  draw(values) {
    const { gl } = this;
    this.veil.use();
    this.veil.set({ ...values, ...this.where });
    gl.depthMask(false);
    gl.bindVertexArray(this.none);
    through(gl, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, CLOUDS));
    gl.depthMask(true);
  }
}
