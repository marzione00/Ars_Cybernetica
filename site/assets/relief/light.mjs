// The light of Themis: the sky of the night and that of the day, and how it falls on whatever is drawn.
import { unit } from './space.mjs';

/** A colour of the style sheets as the card counts light. */
export const rgb = hex => [1, 3, 5].map(i => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);

const NIGHT = {
  sun: unit([-0.66, 0.34, -0.56]),
  sunColor: [0.95, 0.74, 0.56],
  skyColor: [0.06, 0.135, 0.135],
  groundColor: [0.02, 0.035, 0.028],
  haze: [0.022, 0.05, 0.045],
  top: [0.0035, 0.0052, 0.0046],
  deep: [0.002, 0.012, 0.013],
  shallow: [0.01, 0.075, 0.062],
  foam: [0.3, 0.95, 0.6],
  starry: 1,
  glowing: 1.5,
  bloom: 0.55,
  dim: 0.5,
  tint: [1, 1, 1],
};
const DAY = {
  sun: unit([-0.5, 0.62, -0.32]),
  sunColor: [2.1, 1.95, 1.7],
  skyColor: [0.42, 0.58, 0.6],
  groundColor: [0.16, 0.2, 0.17],
  haze: [0.62, 0.78, 0.74],
  top: [0.3, 0.52, 0.56],
  deep: [0.01, 0.1, 0.12],
  shallow: [0.06, 0.36, 0.31],
  foam: [0.85, 1, 0.95],
  starry: 0,
  glowing: 0.6,
  bloom: 0.22,
  dim: 0.1,
  tint: [1, 1, 1],
};
/** The light of a theme of the site. */
export const skyOf = light => (light ? DAY : NIGHT);

export const LIGHT = `
uniform vec3 eye, sun, sunColor, skyColor, groundColor, haze;
uniform float hazeFrom, hazeTo, time, glowing, slack;
uniform float frost;           // from 0, where nobody asks for it, to 1: snow on the ground, ice on the water
uniform vec4 field;            // width and height of the board, and one over them
uniform vec2 lattice;          // how much the odd rows are shifted, and how far a row is from the next
uniform mat4 shade;
uniform sampler2DShadow shadows;
uniform sampler2D glow;        // what shines, seen from above, with its smaller and softer copies

vec2 onField(vec2 p) { return vec2(p.x * field.z, p.y / lattice.y * field.w) + 0.5; }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p) {
  return 0.5 * noise(p) + 0.25 * noise(p * 2.03 + 7.1) + 0.125 * noise(p * 4.1 + 3.7) + 0.0625 * noise(p * 8.2);
}
/** A ground under the snow, that begins from the highest and roughest places. */
vec3 snowed(vec3 color, vec2 p, float height) {
  float lies = smoothstep(0.0, 0.35, frost * 1.35 - 0.62 + 0.09 * height + 0.75 * (fbm(p * 0.7) - 0.3));
  return mix(color, vec3(0.86, 0.96, 1.04) * (0.8 + 0.3 * noise(p * 2.1)), 0.72 * lies);
}
/** How much of the star arrives at a point; slope: 1 where its light only grazes. */
float shadowed(vec3 at, float slope) {
  vec3 q = (shade * vec4(at, 1.0)).xyz * 0.5 + 0.5;
  if (any(lessThan(q, vec3(0))) || any(greaterThan(q, vec3(1)))) return 1.0;
  float sum = 0.0;
  vec2 one = 1.4 / vec2(textureSize(shadows, 0));
  for (int i = -1; i <= 1; i++)
    for (int j = -1; j <= 1; j++)
      sum += texture(shadows, vec3(q.xy + vec2(i, j) * one, q.z - slack * (1.0 + 1.7 * slope)));
  return sum / 9.0;
}
/** The light that comes from the shining places nearby. */
vec3 around(vec2 at, float height) {
  vec2 uv = onField(at);
  vec3 near = textureLod(glow, uv, 1.6).rgb, far = textureLod(glow, uv, 3.4).rgb, wide = textureLod(glow, uv, 5.0).rgb;
  return (near * 0.9 + far * 1.1 + wide * 0.8) * glowing * exp(-max(height, 0.0) * 0.22);
}
/** A surface under this light. open: how much sky it sees; shine and gloss: its reflection. */
vec3 lit(vec3 color, vec3 n, vec3 at, float open, float shine, float gloss) {
  vec3 v = normalize(eye - at), h = normalize(v + sun), near = around(at.xz, at.y);
  float facing = max(dot(n, sun), 0.0);
  float s = facing > 0.0 ? shadowed(at + n * 0.03, 1.0 - facing) : 0.0;
  float edge = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  vec3 sky = mix(groundColor, skyColor, n.y * 0.5 + 0.5) * open;
  vec3 seen = color * (sunColor * facing * s + sky + near * (0.55 + 0.45 * n.y) * open);
  seen += sunColor * s * shine * pow(max(dot(n, h), 0.0), gloss);
  return seen + (skyColor * 1.4 + near * 0.25) * edge * shine * open;
}
/** The star spreads its colour in the haze, where the sea and the sky meet. */
vec3 halo(vec3 way) { return sunColor * vec3(1.0, 0.66, 0.4) * 0.13 * pow(max(dot(way, sun), 0.0), 5.0); }
vec3 distant(vec3 color, vec3 at) {
  float d = length(eye - at), t = smoothstep(hazeFrom, hazeTo, d);
  return mix(color, haze + halo((at - eye) / d), t * t);
}
`;
