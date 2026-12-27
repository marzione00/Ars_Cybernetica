// How many places are alive when a board has settled, according to how many were alive at the beginning: a plateau, where
// the beginning has been forgotten.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { LEFT, SOWN } from './model.mjs';

export function figure() {
  const scene = new Sheet(
    it`La parte dei posti occupati alla fine secondo quella iniziale: per i quadrati una linea piana vicino al tre per cento, fra il quindici e il settanta per cento iniziale; per gli esagoni una linea piana sotto il due per cento, dal quindici al novanta`,
  );
  const at = plot(
    scene,
    { x: [0, 0.9, it`posti occupati all’inizio`], y: [0, 0.04, it`posti occupati alla fine`] },
    {
      x: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map(v => [v, percent(v, 0)]),
      y: [0, 0.01, 0.02, 0.03, 0.04].map(v => [v, percent(v, 0)]),
    },
  );
  const lines = [
    ['square', 'blue'],
    ['hexagon', 'amber'],
  ].map(([lattice, colour]) => {
    const points = LEFT[lattice].map((left, i) => at([SOWN[i], left]));
    return [scene.wire(points, `curve ${colour}`), ...points.map(point => scene.ring(point, 4, colour))];
  });
  scene.key(
    [0, 330],
    [
      ['blue', it`quadrati, regola di Conway`],
      ['amber', it`esagoni, regola di Bays`],
    ],
  );
  const steps = [
    it`Sui quadrati il numero finale non dipende da quello iniziale, purché all’inizio sia occupato fra il quindici e il settanta per cento dei posti. Alla fine ne restano circa tre su cento. Con troppo pochi o con troppi non resta quasi nulla.`,
    it`Sugli esagoni il valore è più basso, circa l’1,8%, e la parte piana è più larga. Nessuna delle due regole contiene il numero che ne risulta.`,
  ];
  const show = (k, t) =>
    lines.forEach(([line, ...rings], i) => {
      line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1);
      rings.forEach((ring, j) => ring.fade(i < k || (i === k && t * rings.length > j) ? 1 : 0));
    });
  return { scene, steps, show };
}
