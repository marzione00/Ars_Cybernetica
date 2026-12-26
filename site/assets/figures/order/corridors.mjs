// The corridors of the Amphitrite at night: a hundred lamps, most of them still, a few that go on changing.
import { it } from '../../common/i18n.mjs';
import { generator } from '../../system/random.mjs';
import { network } from '../../system/lamps.mjs';
import { Scene } from '../engine/scene.mjs';
import { hull } from '../hull.mjs';
import { freezing } from './model.mjs';

const [COLUMNS, ROWS] = [12, 4];

export function figure() {
  const scene = new Scene(
    it`Il ponte dell’Anfitrite di notte, con file di lampade nei corridoi: alcune accese, altre spente, e fra loro pochi collegamenti che mostrano quali lampade un mozzo osserva`,
  );
  hull(scene);
  const n = COLUMNS * ROWS;
  const { watched } = network({ n, K: 2, lit: 0.5 }, generator(5));
  const when = freezing(network({ n, K: 2, lit: 0.5 }, generator(5)));
  const place = i => [62 + (i % COLUMNS) * 31, 26 + Math.floor(i / COLUMNS) * 34];
  for (const i of [16, 21, 30]) {
    for (const j of watched[i])
      scene.wire(
        [
          [...place(i), 4],
          [...place(j), 4],
        ],
        'curve amber',
      );
  }
  for (let i = 0; i < n; i++) {
    const [x, y] = place(i);
    const still = when[i] < Infinity;
    scene.disc([x, y, 0], 5, 14, still ? (i % 3 ? '' : 'blue') : 'amber');
    scene.ball([x, y, 20], 5, still ? (i % 3 ? '' : 'blue') : 'amber');
  }
  scene.plate([...place(3), 24], [-60, -60], it`lampade ferme`, 'blue');
  scene.plate([...place(21), 24], [120, -90], it`lampade che cambiano ancora`, 'amber');
  return { scene };
}
