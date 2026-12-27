// How much a memory is worth on an island that changes: the more cards are replaced, the sooner a detector that has been
// kept recognises one of the new ones by mistake, and is lost.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { RECALL } from './measured.mjs';

export function figure() {
  const scene = new Sheet(
    it`La quota di ritorni scoperti con la memoria scende dal novantaquattro al sessantadue per cento quando l’isola cambia più in fretta, fino a raggiungere quella di un ufficio senza memoria`,
  );
  const at = plot(
    scene,
    {
      x: [0, 0.05, it`schede dell’isola sostituite ogni giorno`],
      y: [0.4, 1, it`ritorni scoperti`],
    },
    {
      x: [0, 0.01, 0.02, 0.03, 0.04, 0.05].map(v => [v, percent(v, 0)]),
      y: [0.4, 0.6, 0.8, 1].map(v => [v, percent(v, 0)]),
    },
  );
  for (const [k, colour] of [
    [2, 'amber'],
    [1, 'blue'],
  ]) {
    const points = RECALL.map(row => at([row[0], row[k]]));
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
