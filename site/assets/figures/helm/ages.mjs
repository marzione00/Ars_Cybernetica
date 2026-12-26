// What could be seen on many planets: the risk of being lost, by age, if all is luck and if some planets hold better.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HABITABLE, LOST } from './measured.mjs';

const SPAN = 300; // millions of years

export function figure() {
  const scene = new Sheet(
    it`La parte dei pianeti ancora abitabili che si perde in trecento milioni di anni, secondo la loro età: se decide la sorte resta intorno a un quarto, se i pianeti sono diversi scende da quattro decimi a poco più di un decimo`,
  );
  const at = plot(
    scene,
    {
      x: [0, 3000, it`età dei pianeti, in milioni di anni`],
      y: [0, 0.5, it`perduti nei successivi trecento milioni di anni`],
    },
    {
      x: [0, 1000, 2000, 3000].map(v => [v, whole(v)]),
      y: [0, 0.1, 0.2, 0.3, 0.4, 0.5].map(v => [v, percent(v, 0)]),
    },
  );
  const line = (values, colour) =>
    scene.wire(
      values.map((v, i) => at([(i + 0.5) * SPAN, v])),
      `curve ${colour}`,
    );
  const lines = [line(LOST.chance, 'amber'), line(LOST.mixed, 'blue')];
  scene.key(
    [0, 322],
    [
      ['amber', it`tutti uguali davanti alla sorte`],
      ['blue', it`alcuni più stabili di altri`],
    ],
  );
  const steps = [
    it`Pianeti nei quali decide soltanto la sorte. Dopo i primi tempi se ne perde sempre la stessa parte, e un pianeta vecchio corre lo stesso rischio di uno giovane.`,
    it`Pianeti con anelli diversi. I peggiori scompaiono per primi, e quelli che rimangono sono i più stabili. Dopo tre miliardi di anni i superstiti sono il ${percent(HABITABLE.mixed[2], 0)} in entrambi i casi, e soltanto le età li distinguono.`,
  ];
  const show = (k, t) => lines.forEach((part, i) => part.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
