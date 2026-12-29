// What grows on the lava, from the first crusts to the wood: small parts for the scenes, each one on its point.
import { generator } from '../../system/random.mjs';

/** A crust of lichens, or a film of algae: a flat stain. */
export function crust(scene, [x, y, z], size = 6, colour = 'amber') {
  const rim = Array.from({ length: 12 }, (_, k) => {
    const angle = (2 * Math.PI * k) / 12;
    const r = size * (1 + 0.16 * Math.sin(2 * angle + x) + 0.1 * Math.sin(3 * angle + y));
    return [x + r * Math.cos(angle), y + r * Math.sin(angle), z];
  });
  return [scene.tile(rim, colour)];
}
/** A fern: some fronds that open from a point. */
export function fern(scene, [x, y, z], size = 13) {
  return [0.1, 0.9, 1.7, 2.6, 3.6, 4.6, 5.5].map(angle => {
    const [dx, dy] = [size * Math.cos(angle), size * Math.sin(angle)];
    return scene.tile(
      [
        [x, y, z],
        [x + dx * 0.5 - dy * 0.17, y + dy * 0.5 + dx * 0.17, z + size * 0.62],
        [x + dx, y + dy, z + size * 0.34],
        [x + dx * 0.5 + dy * 0.17, y + dy * 0.5 - dx * 0.17, z + size * 0.5],
      ],
      'leaf bright',
    );
  });
}
/** A tuft of grass. */
export const grass = (scene, [x, y, z], size = 13) =>
  [-0.5, -0.2, 0.1, 0.4].map(lean =>
    scene.wire(
      [
        [x, y, z],
        [x + lean * size, y - lean * size, z + size * (1 - Math.abs(lean) * 0.5)],
      ],
      'curve green',
    ),
  );
/** A tree: the trunk and a crown of three masses. */
export function tree(scene, [x, y, z], size = 40) {
  const r = size * 0.27;
  return [
    scene.wire(
      [
        [x, y, z],
        [x, y, z + size * 0.7],
      ],
      'track',
    ),
    scene.ball([x - r * 0.6, y + r * 0.3, z + size * 0.66], r * 0.86, 'leaf'),
    scene.ball([x + r * 0.6, y - r * 0.3, z + size * 0.7], r * 0.86, 'leaf'),
    scene.ball([x, y, z + size * 0.95], r, 'leaf bright'),
  ];
}
/** Points scattered in a shape, from the farthest to the nearest, always the same for a seed: spot(u, v) places them. */
export function scatter(count, seed, spot) {
  const random = generator(seed);
  const list = [];
  // Each new point is the one of twelve that is farthest from the others.
  for (let i = 0; i < count; i++) {
    const tries = Array.from({ length: 12 }, () => [random.share(), random.share()]);
    const room = ([u, v]) => Math.min(1, ...list.map(([a, b]) => Math.hypot(a - u, b - v)));
    list.push(tries.reduce((best, one) => (room(one) > room(best) ? one : best)));
  }
  return list.map(([u, v]) => spot(u, v)).sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
}
