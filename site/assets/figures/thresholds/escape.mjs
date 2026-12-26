// How a frozen planet can come out of the ice: the volcanoes go on, and nothing consumes what they give.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { DOUBLING, FOLDS, LEAK, MELTING, balances, doublings, emitted } from './model.mjs';

export const NEEDED = doublings(MELTING[1], MELTING[0]);
/** The share of heat that escapes after so many doublings, reckoned at the temperature of the threshold. */
const leakAfter = many => LEAK - (many * DOUBLING) / emitted(MELTING[0], 1);
const climate = many => balances({ leak: leakAfter(many) }).at(0).degrees;
export const AFTER = climate(NEEDED + 0.02);

export function figure() {
  const scene = new Sheet(
    it`La temperatura di una Terra ghiacciata contro il numero dei raddoppi dell’anidride carbonica: sale lentamente da meno quaranta a meno ventuno gradi, poi dopo sette raddoppi e mezzo balza a trentadue`,
  );
  const at = plot(
    scene,
    { x: [0, 9, it`raddoppi dell’anidride carbonica`], y: [-50, 40, it`temperatura, in gradi`] },
    {
      x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(v => [v, whole(v)]),
      y: [-40, -20, 0, 20, 40].map(v => [v, whole(v)]),
    },
  );
  const frozen = scene.wire(along(0, NEEDED - 0.03, climate, 120).map(at), 'curve blue');
  const free = scene.wire(along(NEEDED - 0.03, 9, climate, 120).map(at), 'curve red');
  scene.wire([at([0, 0]), at([9, 0])], 'track dashed');
  const steps = [
    it`Sotto il ghiaccio la pioggia cessa e le rocce non consumano più nulla. I vulcani continuano a versare anidride carbonica nell’aria, e la Terra si scalda senza che nulla si sciolga.`,
    it`Dopo ${whole(Math.round(2 ** NEEDED / 10) * 10)} volte la quantità ordinaria, a ${whole(Math.round(FOLDS.cold[0]))} gradi, il ghiaccio comincia a ritirarsi, e il ritiro accelera. In pochi secoli la temperatura arriva a ${whole(Math.round(AFTER))} gradi, perché il gas è ancora tutto nell’aria.`,
  ];
  const show = (k, t) => {
    frozen.reveal(k ? 1 : t);
    free.fade(k ? 1 : 0).reveal(k ? t : 0);
  };
  return { scene, steps, show };
}
