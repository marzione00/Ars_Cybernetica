// The difference that a single lamp touched leaves behind it: the calculation and the simulations.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { OFTEN, SPREAD } from './measured.mjs';
import { remains } from './model.mjs';

const LINKS = [1, 2, 3, 4, 5];

export function figure() {
  const scene = new Sheet(
    it`La quota di lampade diverse dopo che una è stata toccata, secondo quante ciascuna ne osserva: nulla con una, quasi nulla con due, il trentotto per cento con tre, vicino alla metà con cinque`,
  );
  const at = plot(
    scene,
    {
      x: [0.5, 5.5, it`lampade osservate da ciascuna`],
      y: [0, 0.6, it`lampade diverse, quando la differenza si diffonde`],
    },
    { x: LINKS.map(v => [v, whole(v)]), y: [0, 0.2, 0.4, 0.6].map(v => [v, percent(v)]) },
  );
  const [, foot] = at([1, 0]);
  const bars = LINKS.map(K => {
    const [x, y] = at([K, Math.max(SPREAD[K], 0.003)]);
    return scene.cell([x - 22, y], [44, foot - y], '', K <= 2 ? 'blue' : 'red');
  });
  const theory = LINKS.map(K => {
    const [x, y] = at([K, remains(K)]);
    return scene.wire(
      [
        [x - 32, y],
        [x + 32, y],
      ],
      'curve amber',
    );
  });
  scene.key([0, 330], [['amber', it`previsione del calcolo`]]);
  const steps = [
    it`In reti di quattrocento lampade se ne inverte una e si attendono sessanta rintocchi. Quando ciascuna ne osserva una o due il disturbo si spegne quasi sempre.`,
    it`Con tre si diffonde ${whole(Math.round(100 * OFTEN[3]))} volte su cento, e raggiunge allora il ${percent(SPREAD[3])} delle lampade. Con quattro e con cinque lo fa più spesso, e più lontano.`,
    it`Le linee sono i valori previsti dal calcolo. Con due lampade osservate la previsione è zero, e le simulazioni mostrano un residuo dovuto al numero finito delle lampade.`,
  ];
  const show = (k, t) => {
    bars.forEach((bar, i) => bar.fade(i < 2 ? 1 : k === 0 ? 0.1 : k === 1 ? t : 1));
    theory.forEach(line => line.fade(k === 2 ? t : 0));
  };
  return { scene, steps, show };
}
