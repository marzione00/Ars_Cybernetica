// The third greenhouse: tanks of water, the heap of stones with its white crust, the stove that nobody can reach.
import { it } from '../../common/i18n.mjs';
import { generator } from '../../system/random.mjs';
import { Scene } from '../engine/scene.mjs';
import { island } from '../island.mjs';

export function figure() {
  const scene = new Scene(
    it`L’interno della terza serra di Themis: due vasche d’acqua, un mucchio di pietre scure in parte coperte da una crosta bianca, e una stufa accesa in un angolo`,
  );
  island(scene);
  for (const [x, y] of [
    [90, 46],
    [92, 116],
  ]) {
    scene.disc([x, y, 0], 28, 20, 'teal');
    scene.disc([x, y, 20], 28, 1, 'teal');
  }
  const random = generator(9);
  for (let layer = 0; layer < 3; layer++)
    for (let k = 0; k < 13 - layer * 4; k++) {
      const [x, y] = [
        190 + layer * 16 + (k % 5) * 28 + 8 * random.share(),
        44 + layer * 12 + Math.floor(k / 5) * 32 + 8 * random.share(),
      ];
      const side = 18 + 6 * random.share();
      scene.box([x, y, layer * 16], [side, side, 16], (k + layer) % 3 ? '' : 'blue');
    }
  scene.box([366, 34, 0], [44, 38, 46], 'red');
  scene.column([382, 48, 46], [10, 10], 'red');
  scene.plate([90, 46, 21], [-40, -76], it`vasca`, 'teal');
  scene.plate([240, 110, 34], [40, 96], it`pietre e crosta bianca`, 'blue');
  scene.plate([388, 34, 46], [74, -40], it`stufa`, 'red');
  return { scene };
}
