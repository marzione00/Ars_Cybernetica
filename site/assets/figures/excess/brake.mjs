// The machines stopped, day by day, after an error that has stopped twenty-four: without a brake, with a weak one, with
// one that is enough.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { stops } from './model.mjs';

const DAYS = 25;
export const COURSES = [0, 0.02, 0.04].map(brake => ({
  brake,
  list: stops({ first: 24, brake, days: DAYS }),
}));

export function figure() {
  const scene = new Sheet(
    it`Tre andamenti dopo lo stesso errore: senza freno le macchine ferme salgono a cinquantadue e vi restano, con un freno debole si fermano a ventiquattro, con uno sufficiente tornano a zero in due settimane`,
  );
  const at = plot(
    scene,
    { x: [0, DAYS, it`giorni`], y: [0, 60, it`macchine ferme`] },
    {
      x: [0, 5, 10, 15, 20, 25].map(v => [v, whole(v)]),
      y: [0, 20, 40, 60].map(v => [v, whole(v)]),
    },
  );
  COURSES.forEach(({ list }, i) =>
    scene.wire(
      list.map(({ t, y }) => at([t, y])),
      ['curve red', 'curve amber', 'curve blue'][i],
    ),
  );
  scene.key(
    [0, 330],
    [
      ['red', it`nessun freno`],
      ['amber', it`freno debole`],
      ['blue', it`freno sufficiente`],
    ],
  );
  return { scene };
}
