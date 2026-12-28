// Twelve islets on some of which a butterfly lives, while on the others it can arrive. On each step some are emptied and
// some are reached; at the end half of them are lost.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { butterfly, islet } from './islet.mjs';

const STEP = 96;
/** [column, row, radius, height] of each islet, from the farthest to the nearest. */
export const ISLETS = [
  [0, 0, 27, 18],
  [1, 0, 33, 28],
  [2.1, 0, 25, 14],
  [3.1, 0.1, 30, 22],
  [0.1, 1, 30, 24],
  [1.2, 1.1, 25, 14],
  [2.2, 1, 35, 30],
  [3.3, 1.2, 26, 16],
  [0, 2.1, 25, 16],
  [1, 2.2, 32, 24],
  [2.1, 2.1, 26, 15],
  [3.1, 2.3, 31, 22],
];
/** Which islets are inhabited at each moment, and which are lost. */
export const PEOPLED = [[1, 3, 4, 6, 8, 9, 10], [1, 3, 5, 6, 8, 9, 11], [2, 6, 9], []];
export const LOST = [1, 3, 4, 7, 8, 11];

function placed(scene, [column, row, r, h], seed) {
  const [x, y] = [column * STEP, row * STEP];
  const { top, shrubs } = islet(scene, [x, y], { r, h, seed });
  const wings = [
    [-0.35, -0.1, 9],
    [0.3, -0.2, 14],
    [0.05, 0.4, 7],
  ].flatMap(([dx, dy, up]) => butterfly(scene, [x + dx * r, y + dy * r, h + up], 6));
  return { top, shrubs, wings };
}
export function figure() {
  const scene = new Scene(
    it`Dodici isolotti nel mare: su sette vivono delle farfalle, gli altri sono vuoti; le farfalle scompaiono da alcuni e raggiungono altri, finché metà degli isolotti viene coperta dalla cenere`,
  );
  const islets = ISLETS.map((one, i) => placed(scene, one, i));
  const steps = [
    it`Su sette isolotti delle Nereidi vivono le farfalle, e gli altri potrebbero ospitarle. Ciascuna colonia è piccola, e una stagione sfavorevole basta a farla scomparire.`,
    it`Qualche anno dopo due isolotti si sono svuotati, e altri due sono stati raggiunti. Il numero è rimasto lo stesso, e l’elenco è cambiato.`,
    it`La cenere copre metà degli isolotti. Ne restano sei in buono stato, e gli arrivi, che provengono da quelli abitati, si diradano.`,
    it`Uno alla volta si svuotano anche i sei rimasti intatti. A nessuno di loro era accaduto nulla.`,
  ];
  const show = (k, t) =>
    islets.forEach(({ top, shrubs, wings }, i) => {
      const [before, now] = [PEOPLED[Math.max(0, k - 1)].includes(i), PEOPLED[k].includes(i)];
      const buried = k > 1 && LOST.includes(i);
      top.colour(buried ? 'red' : now ? 'blue' : 'land');
      shrubs.forEach(shrub => shrub.fade(buried ? 0 : 1));
      wings.forEach(wing => wing.fade(before === now ? Number(now) : now ? t : 1 - t));
    });
  return { scene, steps, show };
}
