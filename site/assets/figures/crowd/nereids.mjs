// The Nereids, the islets around Themis: goats on the largest, shearwaters on another, butterflies on many.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { birds, butterfly, goat, islet } from './islet.mjs';

/** The centre, the radius, the height and the coast of each islet, from the farthest to the nearest. */
const FAR = [
  [[40, 20], { r: 24, h: 20, seed: 1 }],
  [[150, -44], { r: 28, h: 26, seed: 4 }],
  [[262, -70], { r: 20, h: 14, seed: 6 }],
  [[-60, 118], { r: 30, h: 30, seed: 3 }],
];
const GALATEA = [[120, 110], { r: 74, h: 40, seed: 2 }];
const NEAR = [
  [[262, 62], { r: 34, h: 24, seed: 5 }],
  [[330, -6], { r: 22, h: 16, seed: 2 }],
  [[10, 226], { r: 26, h: 18, seed: 7 }],
  [[176, 244], { r: 34, h: 22, seed: 9 }],
  [[284, 186], { r: 24, h: 14, seed: 1 }],
];
const GOATS = [
  [76, 84],
  [108, 60],
  [140, 92],
  [96, 122],
  [128, 142],
  [160, 124],
];
/** Butterflies above the middle of an islet. */
const swarm = (scene, [[x, y], { r, h }]) =>
  [
    [-0.3, 0.1, 10],
    [0.3, -0.2, 16],
    [0.1, 0.4, 8],
  ].forEach(([dx, dy, up]) => butterfly(scene, [x + dx * r, y + dy * r, h + up]));

export function figure() {
  const scene = new Scene(
    it`Le Nereidi, isolotti rocciosi intorno a Themis: capre sul più grande, Galatea, uccelli marini sopra un altro, farfalle su tre`,
  );
  for (const one of FAR) islet(scene, ...one);
  swarm(scene, FAR[1]);
  islet(scene, ...GALATEA);
  for (const [x, y] of GOATS) goat(scene, [x, y, GALATEA[1].h]);
  for (const one of NEAR) islet(scene, ...one);
  swarm(scene, NEAR[0]);
  swarm(scene, NEAR[3]);
  birds(scene, [
    [-70, 100, 66],
    [-40, 128, 82],
    [-84, 142, 54],
    [-30, 96, 60],
  ]);
  scene.plate([90, 62, GALATEA[1].h], [36, -84], it`Galatea`, 'amber');
  scene.plate([FAR[3][0][0], FAR[3][0][1], 30], [-30, 86], it`le berte`, 'blue');
  scene.plate([NEAR[0][0][0], NEAR[0][0][1], 40], [52, -52], it`le farfalle`, 'amber');
  return { scene };
}
