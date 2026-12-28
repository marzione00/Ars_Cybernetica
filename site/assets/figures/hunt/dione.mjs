// Dione, the second of the Nereids: goats at pasture, two dogs, and the rocks that the dogs cannot climb.
import { it } from '../../common/i18n.mjs';
import { dog, goat, islet } from '../crowd/islet.mjs';
import { Scene } from '../engine/scene.mjs';

const GROUND = { r: 118, h: 34, seed: 2 };
const ROCKS = [
  [[-50, -30], { r: 40, h: 90, seed: 5, base: GROUND.h }],
  [[14, -66], { r: 28, h: 72, seed: 3, base: GROUND.h }],
];
const ON_ROCKS = [
  [-66, -42, 90],
  [-40, -22, 90],
  [8, -72, 72],
];
const AT_PASTURE = [
  [44, 10],
  [80, -18],
  [70, 46],
  [30, 66],
];
const PACK = [
  [-14, 72],
  [-52, 50],
];

export function figure() {
  const scene = new Scene(
    it`Dione, un isolotto con l’erba alta: quattro capre al pascolo, due cani che si avvicinano, tre capre sulle rocce dove i cani non salgono`,
  );
  islet(scene, [190, -110], { r: 22, h: 16, seed: 4 });
  islet(scene, [0, 0], GROUND);
  for (const [centre, shape] of ROCKS) islet(scene, centre, shape);
  for (const place of ON_ROCKS) goat(scene, place);
  for (const [x, y] of AT_PASTURE) goat(scene, [x, y, GROUND.h]);
  for (const [x, y] of PACK) dog(scene, [x, y, GROUND.h]);
  islet(scene, [156, 128], { r: 26, h: 18, seed: 7 });
  scene.plate([-50, -30, 90], [-40, -58], it`le rocce`, 'blue');
  scene.plate([84, -16, GROUND.h + 7], [58, -46], it`le capre`, 'teal');
  scene.plate([-46, 52, GROUND.h + 5], [-60, 66], it`i cani`, 'amber');
  return { scene };
}
