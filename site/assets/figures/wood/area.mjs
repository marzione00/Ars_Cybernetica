// The number of species against the area where they are counted: ten times as much holds about twice as many.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { speciesOn } from './model.mjs';

const MOST = 100; // hectares
/** The share of the species that is left on a part of the area. */
export const left = part => speciesOn(part) / speciesOn(1);

export function figure() {
  const scene = new Sheet(
    it`Il numero di specie secondo l’area: ${whole(speciesOn(1))} su un ettaro, ${whole(speciesOn(10))} su dieci, ${whole(speciesOn(100))} su cento`,
  );
  const at = plot(
    scene,
    { x: [0, MOST, it`area, in ettari`], y: [0, 45, it`numero di specie`] },
    {
      x: [0, 20, 40, 60, 80, 100].map(v => [v, whole(v)]),
      y: [0, 10, 20, 30, 40].map(v => [v, whole(v)]),
    },
  );
  // The points are dense where the curve is steep.
  const points = along(0, Math.sqrt(MOST), v => speciesOn(v * v)).map(([v, species]) => [v * v, species]);
  const line = scene.wire(points.map(at), 'curve teal');
  const drops = [1, 10, 100].map(area => [
    scene.wire([at([area, 0]), at([area, speciesOn(area)])], 'curve blue dashed'),
    scene.ring(at([area, speciesOn(area)]), 6, 'blue'),
  ]);
  const spot = scene.ring(at([MOST, speciesOn(MOST)]), 9, 'amber lit');
  const steps = [
    it`Su un ettaro si trovano ${whole(speciesOn(1))} specie, su dieci ${whole(speciesOn(10))}, su cento ${whole(speciesOn(100))}. A ogni area dieci volte maggiore corrisponde un numero doppio.`,
    it`Se l’isola perde metà della superficie il numero scende da ${whole(speciesOn(100))} a ${whole(speciesOn(50))}, cioè di circa un quinto.`,
    it`Se ne rimane un decimo scende a ${whole(speciesOn(10))}. Le prime riduzioni costano poco, le ultime molto.`,
  ];
  const show = (k, t) => {
    line.reveal(k ? 1 : t);
    drops.forEach((parts, i) => parts.forEach(part => part.fade(k || t > [0.1, 0.32, 0.98][i] ? 1 : 0)));
    const area = [MOST, mix(100, 50, t), mix(50, 10, t)][k];
    const [[x0, y0], [x, y]] = [at([MOST, speciesOn(MOST)]), at([area, speciesOn(area)])];
    spot.shift([x - x0, y - y0]).fade(k ? 1 : 0);
  };
  return { scene, steps, show };
}
