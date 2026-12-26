// Where what the volcanoes give meets what the rocks consume, and how the meeting place moves.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { DOUBLING, NOW, settled, weathering } from './model.mjs';

/** The weathering at a temperature that is due to the carbon dioxide alone. */
const consumed = warmth => weathering(warmth, 2 ** ((warmth - NOW) / DOUBLING));

export function figure() {
  const scene = new Sheet(
    it`Il consumo delle rocce cresce con la temperatura, le emissioni dei vulcani sono una linea orizzontale: le due si incontrano a quindici gradi, e a venti quando le emissioni raddoppiano`,
  );
  const at = plot(
    scene,
    {
      x: [5, 25, it`temperatura della Terra, in gradi`],
      y: [0, 3, it`carbonio per anno, uno è il valore attuale`],
    },
    { x: [5, 10, 15, 20, 25].map(v => [v, whole(v)]), y: [0, 1, 2, 3].map(v => [v, whole(v)]) },
  );
  scene.wire(
    along(5, 25, consumed)
      .filter(([, y]) => y <= 3)
      .map(at),
    'curve blue',
  );
  const level = volcanoes => scene.wire([at([5, volcanoes]), at([25, volcanoes])], 'curve red');
  const lines = [level(1), level(2)];
  const mark = scene.ring([0, 0], 9, 'amber lit');
  scene.key(
    [0, 330],
    [
      ['blue', it`consumato dalle rocce`],
      ['red', it`versato dai vulcani`],
    ],
  );
  const double = settled({ volcanoes: 2 });
  const steps = [
    it`A destra dell’incontro le rocce consumano più di quanto i vulcani versino. L’anidride carbonica diminuisce, e la Terra si raffredda. A sinistra accade il contrario.`,
    it`Se i vulcani raddoppiano la loro attività l’incontro si sposta a ${number(double, 1)} gradi. Il disturbo rimane, ridotto a uno scarto di ${number(double - NOW, 1)} gradi.`,
  ];
  const show = (k, t) => {
    lines[0].fade(k ? 0.45 : 1);
    lines[1].fade(k ? t : 0);
    const warmth = k ? NOW + (double - NOW) * t : 9 + (NOW - 9) * t;
    mark.shift(at([warmth, consumed(warmth)]));
  };
  return { scene, steps, show };
}
