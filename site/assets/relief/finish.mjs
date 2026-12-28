// The last hand on a picture: what shines spreads around it, what is far from the middle softens, the light is brought
// within what a screen can show.
import { program } from './gl.mjs';

const STEPS = 6; // smaller and smaller copies, for the glow
const WHOLE = `
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  gl_Position = vec4(uv * 2.0 - 1.0, 0, 1);
}`;
const SMALLER = `
in vec2 uv;
uniform sampler2D from;
uniform vec2 one;
uniform float bright;                      // 1: only what shines passes
out vec4 color;
vec3 at(float x, float y) { return textureLod(from, uv + vec2(x, y) * one, 0.0).rgb; }
void main() {
  vec3 c = at(0.0, 0.0) * 0.25;
  c += (at(-1.0, -1.0) + at(1.0, -1.0) + at(-1.0, 1.0) + at(1.0, 1.0)) * 0.125;
  c += (at(-2.0, 0.0) + at(2.0, 0.0) + at(0.0, -2.0) + at(0.0, 2.0)) * 0.0625;
  if (bright > 0.5) {
    c = min(c, vec3(12.0));
    c *= smoothstep(0.7, 2.4, max(c.r, max(c.g, c.b)));
  }
  color = vec4(c, 1.0);
}`;
const LARGER = `
in vec2 uv;
uniform sampler2D from;
uniform vec2 one;
uniform float share;
out vec4 color;
void main() {
  vec3 c = vec3(0);
  for (int i = -1; i <= 1; i++)
    for (int j = -1; j <= 1; j++)
      c += textureLod(from, uv + vec2(i, j) * one, 0.0).rgb * float((2 - abs(i)) * (2 - abs(j)));
  color = vec4(c / 16.0 * share, 1.0);
}`;
const LAST = `
in vec2 uv;
uniform sampler2D from, halo, soft;
uniform vec2 shape;
uniform float blur, bloom, dim;
uniform vec3 tint;                         // the colour of the air, over everything
out vec4 color;
vec3 film(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  float away = smoothstep(0.2, 0.58, abs(uv.y - 0.5)) * blur;
  vec3 c = mix(textureLod(from, uv, 0.0).rgb, textureLod(soft, uv, 0.0).rgb, away);
  c += textureLod(halo, uv, 0.0).rgb * bloom;
  c *= tint;
  c *= 1.0 - dim * smoothstep(0.25, 0.95, length((uv - 0.5) * vec2(1.05, 0.95)) * 1.25);
  c = pow(film(c * 0.92), vec3(1.0 / 2.2));
  color = vec4(c + (grain(uv * shape) - 0.5) * 0.012, 1.0);
}`;

export class Finish {
  constructor(gl) {
    this.gl = gl;
    // Without floating-point pictures the light is cut at one, and the glow is weaker.
    this.deep = Boolean(
      gl.getExtension('EXT_color_buffer_float') ?? gl.getExtension('EXT_color_buffer_half_float'),
    );
    [this.smaller, this.larger, this.last] = [SMALLER, LARGER, LAST].map(one => program(gl, WHOLE, one));
    this.none = gl.createVertexArray();
    this.targets = [];
    this.buffers = [];
  }
  target(wide, high) {
    const { gl } = this;
    const [w, h] = [wide, high].map(size => Math.max(2, Math.floor(size)));
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, this.deep ? gl.RGBA16F : gl.RGBA8, w, h);
    for (const name of ['TEXTURE_MIN_FILTER', 'TEXTURE_MAG_FILTER'])
      gl.texParameteri(gl.TEXTURE_2D, gl[name], gl.LINEAR);
    for (const name of ['TEXTURE_WRAP_S', 'TEXTURE_WRAP_T'])
      gl.texParameteri(gl.TEXTURE_2D, gl[name], gl.CLAMP_TO_EDGE);
    const frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const made = { texture, frame, wide: w, high: h };
    this.targets.push(made);
    return made;
  }
  resize(wide, high) {
    const { gl } = this;
    if (this.wide === wide && this.high === high) return;
    Object.assign(this, { wide, high });
    for (const { texture, frame } of this.targets) {
      gl.deleteTexture(texture);
      gl.deleteFramebuffer(frame);
    }
    this.targets = [];
    this.scene = this.target(wide, high);
    this.glow = Array.from({ length: STEPS }, (_, i) =>
      this.target(wide / 2 ** (i + 1), high / 2 ** (i + 1)),
    );
    [this.half, this.quarter, this.soft] = [2, 4, 2].map(by => this.target(wide / by, high / by));
    this.many();
  }
  /** The picture in which the scene is drawn: each of its points is the mean of four. */
  many() {
    const { gl } = this;
    for (const one of this.buffers) gl.deleteRenderbuffer(one);
    this.first ??= gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.first);
    const samples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
    this.buffers = [
      [this.deep ? gl.RGBA16F : gl.RGBA8, gl.COLOR_ATTACHMENT0],
      [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT],
    ].map(([kind, place]) => {
      const buffer = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, buffer);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, kind, this.wide, this.high);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, place, gl.RENDERBUFFER, buffer);
      return buffer;
    });
  }
  begin() {
    const { gl } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.first);
    gl.viewport(0, 0, this.wide, this.high);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  }
  pass(by, from, to, values = {}) {
    const { gl } = this;
    gl.bindFramebuffer(gl.FRAMEBUFFER, to?.frame ?? null);
    gl.viewport(0, 0, to?.wide ?? this.wide, to?.high ?? this.high);
    by.use();
    by.set({ from: { unit: 0, texture: from.texture }, one: [1 / from.wide, 1 / from.high], ...values });
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /** values: blur, bloom, dim, tint. */
  end(values) {
    const { gl, scene, glow, wide, high } = this;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.first);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, scene.frame);
    gl.blitFramebuffer(0, 0, wide, high, 0, 0, wide, high, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.disable(gl.DEPTH_TEST);
    gl.bindVertexArray(this.none);
    this.pass(this.smaller, scene, this.half, { bright: 0 });
    this.pass(this.smaller, this.half, this.quarter, { bright: 0 });
    this.pass(this.larger, this.quarter, this.soft, { share: 1 });
    this.pass(this.smaller, scene, glow[0], { bright: 1 });
    for (let i = 1; i < STEPS; i++) this.pass(this.smaller, glow[i - 1], glow[i], { bright: 0 });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = STEPS - 1; i > 0; i--) this.pass(this.larger, glow[i], glow[i - 1], { share: 0.85 });
    gl.disable(gl.BLEND);
    const [halo, soft] = [glow[0], this.soft].map(({ texture }, i) => ({ unit: i + 1, texture }));
    this.pass(this.last, scene, null, { halo, soft, shape: [wide, high], ...values });
    gl.enable(gl.DEPTH_TEST);
  }
}
