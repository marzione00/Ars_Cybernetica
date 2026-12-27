// The ground of the second greenhouse: white daisies everywhere, and the dark ones in the coolest corner.
import { it } from '../../common/i18n.mjs';
import { generator } from '../../system/random.mjs';
import { Scene } from '../engine/scene.mjs';
import { island } from '../island.mjs';

export function figure() {
  const scene = new Scene(
    it`Il suolo della seconda serra di Themis, coperto di margherite bianche; quelle scure occupano soltanto l’angolo più lontano dal sole`,
  );
  island(scene);
  const random = generator(6);
  for (let row = 0; row < 5; row++)
    for (let k = 0; k < 13; k++) {
      const [x, y] = [66 + k * 30 + 8 * random.share(), 18 + row * 30 + 8 * random.share()];
      if (random.share() < 0.16) continue; // bare ground
      const dark = k < 4 - row;
      scene.wire(
        [
          [x, y, 0],
          [x, y, 12],
        ],
        'track',
      );
      scene.disc([x, y, 12], 8, 2, dark ? 'teal' : '');
      scene.ball([x, y, 16], 3, dark ? 'teal' : 'amber');
    }
  scene.ball([430, 20, 120], 16, 'amber');
  scene.plate([84, 30, 16], [-40, -80], it`margherite scure`, 'teal');
  scene.plate([330, 130, 16], [90, 70], it`margherite bianche`, 'amber');
  return { scene };
}
