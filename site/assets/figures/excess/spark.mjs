// How long a false alarm must last for the alarms to go on by themselves, against how many machines it stops in a day.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { longest } from './model.mjs';

const PUSHES = [2.2, 2.4, 2.7, 3, 3.5, 4, 5, 6, 7, 8.5, 10, 12, 15, 20, 28, 40];
const MOST = 8;

export function figure() {
  const scene = new Sheet(
    it`Una curva che scende: poche macchine fermate ogni giorno devono esserlo a lungo per innescare gli allarmi, molte bastano per poche ore`,
  );
  const at = plot(
    scene,
    {
      x: [0, 40, it`macchine fermate ogni giorno dal primo errore`],
      y: [0, MOST, it`giorni di durata dell’errore`],
    },
    {
      x: [0, 10, 20, 30, 40].map(v => [v, whole(v)]),
      y: [0, 2, 4, 6, 8].map(v => [v, whole(v)]),
    },
  );
  const points = PUSHES.map(push => [push, longest(push)]);
  const [[x0, y0], [x1, y1]] = points;
  const start = [x0 + ((x1 - x0) * (y0 - MOST)) / (y0 - y1), MOST];
  scene.wire([start, ...points.filter(([, days]) => days <= MOST)].map(at), 'curve amber');
  scene.text(at([22, 4.6]), it`gli allarmi proseguono da soli`, 'red');
  scene.text(at([1, 0.5]), it`si spengono`, 'start');
  return { scene };
}
