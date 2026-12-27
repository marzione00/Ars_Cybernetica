// The clouds over an island: soft patches that drift, more solid when there are more of them.
import { program, through } from './gl.mjs';
import { LIGHT } from './light.mjs';

const PATCHES = 34;
const PATCH = `
uniform mat4 view;
uniform vec3 right, above;
uniform vec3 ceiling;                      // how high the clouds are, and between which distances from the middle
uniform float time;
out vec2 spot;
out float chance;
out vec3 at;
float chanceOf(float n) { return fract(sin(n * 91.17) * 43758.5453); }
void main() {
  float id = float(gl_InstanceID), turn = id * 2.4 + time * 0.012;
  chance = chanceOf(id + 1.0);
  spot = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  float far = mix(ceiling.y, ceiling.z, chanceOf(id * 3.1 + 2.0));
  at = vec3(cos(turn) * far, ceiling.x + 4.0 * chanceOf(id * 5.3), sin(turn) * far);
  at += (right * spot.x * 1.5 + above * spot.y) * (5.0 + 5.0 * chance);
  gl_Position = view * vec4(at, 1.0);
}`;
const VAPOUR = `
in vec2 spot;
in float chance;
in vec3 at;
uniform float amount;
out vec4 color;
void main() {
  float body = fbm(spot * 1.6 + chance * 31.0 + time * 0.02);
  float solid = smoothstep(1.0, 0.1, length(spot) + (body - 0.45) * 1.1) * 0.38 * amount;
  solid *= smoothstep(1.0, 0.65, length(spot));   // nothing reaches the border of the patch
  float side = clamp(0.5 + 0.5 * dot(normalize(vec3(spot, 0.4)), normalize(vec3(-sun.x, sun.y + 0.3, 0.2))), 0.0, 1.0);
  vec3 seen = (0.5 + 0.8 * body) * (skyColor * 1.5 + sunColor * side * 0.45);
  color = vec4(distant(seen, at), solid);
}`;
export class Clouds {
  constructor(gl) {
    this.gl = gl;
    this.vapour = program(gl, PATCH, LIGHT + VAPOUR);
    this.none = gl.createVertexArray();
  }
  /** amount: from 0 to 1; ceiling: their height, and the distances from the middle between which they stay. */
  draw(values, amount, ceiling) {
    const { gl } = this;
    this.vapour.use();
    this.vapour.set({ ...values, amount, ceiling });
    gl.depthMask(false);
    gl.bindVertexArray(this.none);
    through(gl, () => gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, PATCHES));
    gl.depthMask(true);
  }
}
