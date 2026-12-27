// The mean number of machines struck by one card, against R, in a population without end: with no signal it grows without
// limit at the threshold, with an immediate one it is 1 + R.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { along, plot } from '../engine/plot.mjs';

const TOP = 10;
export const alone = ratio => 1 / (1 - ratio);
export const signalled = ratio => 1 + ratio;

export function figure() {
  const scene = new Sheet(
    it`Il numero medio di macchine colpite per ogni scheda sfuggita: senza segnale diverge quando R si avvicina a uno, con un segnale immediato cresce lentamente lungo una retta`,
  );
  const at = plot(
    scene,
    { x: [0, 5, it`macchine colpite da ciascuna, R`], y: [0, TOP, it`macchine per ogni scheda sfuggita`] },
    { x: [0, 1, 2, 3, 4, 5].map(v => [v, number(v)]), y: [0, 5, 10].map(v => [v, number(v)]) },
  );
  scene.wire([at([1, 0]), at([1, TOP])], 'track dashed');
  scene.wire(along(0, 1 - 1 / TOP, alone).map(at), 'curve red');
  scene.wire(along(0, 5, signalled, 2).map(at), 'curve amber');
  scene.text(at([1.12, 9]), it`senza segnale`, 'start red');
  scene.text(at([2.35, 2.4]), it`con un segnale immediato`, 'start amber');
  return { scene };
}
