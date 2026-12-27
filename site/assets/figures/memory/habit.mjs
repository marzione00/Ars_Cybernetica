// A stranger that passes often is taken for a card of the island: the detectors that would recognise it are discarded
// during their trial.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HABIT } from './measured.mjs';

export function figure() {
  const scene = new Sheet(
    it`La quota di arrivi scoperti in funzione dell’intervallo fra un arrivo e il successivo: per una scheda che torna ogni giorno è quasi nulla senza memoria, e cresce fino a due terzi per una che torna di rado`,
  );
  // Each mark is twice the one before.
  const place = Math.log2;
  const at = plot(
    scene,
    {
      x: [-1, 6, it`giorni fra un arrivo e il successivo`],
      y: [0, 1, it`arrivi scoperti`],
    },
    {
      x: HABIT.map(([days]) => [place(days), days < 1 ? '½' : String(days)]),
      y: [0, 0.5, 1].map(v => [v, percent(v, 0)]),
    },
  );
  for (const [k, colour] of [
    [2, 'amber'],
    [1, 'blue'],
  ]) {
    const points = HABIT.map(row => at([place(row[0]), row[k]]));
    scene.wire(points, 'curve ' + colour);
    for (const point of points) scene.ring(point, 5, colour);
  }
  scene.key(
    [0, 330],
    [
      ['amber', it`venti posti riservati alla memoria`],
      ['blue', it`nessuna memoria`],
    ],
  );
  return { scene };
}
