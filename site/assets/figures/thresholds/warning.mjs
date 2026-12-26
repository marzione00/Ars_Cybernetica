// The time in which the climate forgets a disturbance, while the light fades: it grows before the leap.
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { FOLDS, balances, slowness } from './model.mjs';

export const memory = light => slowness(balances({ light }).at(-1).degrees, light);

export function figure() {
  const scene = new Sheet(
    it`Il tempo che il clima impiega a dimenticare un disturbo, contro la diminuzione della luce: tre anni con la luce attuale, dieci anni poco prima della soglia, e poi cresce senza limite`,
  );
  const last = FOLDS.warm[1] + 0.0015;
  const at = plot(
    scene,
    { x: [0, 0.12, it`luce in meno`], y: [0, 16, it`anni per dimenticare un disturbo`] },
    {
      x: [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12].map(v => [v, percent(v, 0)]),
      y: [0, 4, 8, 12, 16].map(v => [v, whole(v)]),
    },
  );
  const line = scene.wire(
    along(0, 1 - last, less => memory(1 - less), 90)
      .filter(([, years]) => years <= 16)
      .map(at),
    'curve blue',
  );
  const edge = scene.wire([at([1 - FOLDS.warm[1], 0]), at([1 - FOLDS.warm[1], 16])], 'curve red dashed');
  const steps = [
    it`Oggi un anno insolito sarebbe dimenticato in ${number(memory(1), 1)} anni circa. Mentre la luce diminuisce la temperatura cambia di poco, e il ritorno diventa più lento.`,
    it`Vicino alla soglia il ritorno richiede un tempo sempre maggiore. La valle è quasi piana, e la sfera vi si attarda. È un segnale che si può misurare prima del salto.`,
  ];
  const show = (k, t) => {
    line.reveal(k ? 0.6 + 0.4 * t : 0.6 * t);
    edge.fade(k ? t : 0);
  };
  return { scene, steps, show };
}
