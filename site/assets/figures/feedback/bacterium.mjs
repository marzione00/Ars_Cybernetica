// A bacterium after the food around it has increased: its activity falls and comes back exactly to the value of before,
// because a chemical memory adds up the deviation (Yi, Huang, Simon and Doyle, 2000).
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { adapts } from './model.mjs';

const TIME = 20;
export const COURSE = adapts(TIME);

export function figure() {
  const scene = new Sheet(
    it`L’attività dei recettori scende quando il nutrimento aumenta e ritorna al valore di prima, mentre i gruppi metilici aggiunti ai recettori salgono a un valore nuovo e vi rimangono`,
  );
  const at = plot(
    scene,
    { x: [0, TIME, it`tempo, in minuti del modello`], y: [0, 2, ''] },
    { x: [0, 5, 10, 15, 20].map(v => [v, whole(v)]), y: [0, 1, 2].map(v => [v, number(v, 0)]) },
  );
  const lines = [scene.wire([at([0, 1])], 'curve blue'), scene.wire([at([0, 1])], 'curve amber')];
  scene.key(
    [0, 330],
    [
      ['blue', it`attività dei recettori`],
      ['amber', it`gruppi metilici aggiunti`],
    ],
  );
  const steps = [
    it`Il nutrimento è costante, e i recettori hanno un’attività ordinaria, posta uguale a uno.`,
    it`Il nutrimento aumenta di colpo. L’attività diminuisce, e il batterio nuota diritto più a lungo.`,
    it`Finché l’attività è minore dell’ordinario i gruppi metilici aggiunti sono più di quelli tolti, e il loro numero cresce.`,
    it`L’attività è ritornata esattamente al valore di prima, benché il nutrimento sia rimasto alto. Il batterio può accorgersi di un nuovo aumento.`,
  ];
  const ENDS = [4.9, 5.4, 9, TIME];
  const show = (k, t) => {
    const from = k ? ENDS[k - 1] : 0;
    const list = COURSE.filter(one => one.t <= from + (ENDS[k] - from) * t);
    lines[0].draw(list.map(one => at([one.t, one.a])));
    lines[1].draw(list.map(one => at([one.t, one.m])));
  };
  return { scene, steps, show };
}
