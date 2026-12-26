// The temperature of the planet while the light fades and while it grows again.
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { FOLDS, balances } from './model.mjs';

const lights = (from, to) => along(from, to, light => light, 60).map(([light]) => light);
const branch = (list, side) => list.map(light => [light, balances({ light }).at(side).degrees]);
/** The climate on the way down and on the way back: both begin on the right. */
export const DOWN = branch(lights(1.3, 0.8), -1);
export const UP = branch(lights(0.8, 1.3), 0);

export function figure() {
  const scene = new Sheet(
    it`La temperatura della Terra contro la luce del Sole: diminuendo la luce scende lentamente fino a un salto all’ottantanove per cento, poi resta sotto i quaranta gradi sotto zero, e risalendo la luce il ritorno avviene soltanto al centoventicinque per cento`,
  );
  const at = plot(
    scene,
    { x: [0.8, 1.3, it`luce del Sole, uno è quella attuale`], y: [-60, 40, it`temperatura, in gradi`] },
    {
      x: [0.8, 0.9, 1, 1.1, 1.2, 1.3].map(v => [v, number(v, 1)]),
      y: [-60, -40, -20, 0, 20, 40].map(v => [v, whole(v)]),
    },
  );
  const down = scene.wire(DOWN.map(at), 'curve blue');
  const up = scene.wire(UP.map(at), 'curve amber');
  const now = scene.ring(at([1, balances().at(-1).degrees]), 9, 'blue lit');
  scene.key(
    [0, 330],
    [
      ['blue', it`la luce diminuisce`],
      ['amber', it`la luce aumenta`],
    ],
  );
  const steps = [
    it`Se il Sole si indebolisce la Terra si raffredda poco alla volta. Con il ${percent(1 - FOLDS.warm[1], 0)} di luce in meno il ghiaccio oltrepassa la soglia, e in pochi decenni copre ogni cosa.`,
    it`Restituendo la luce perduta il ghiaccio rimane. Per scioglierlo occorrerebbe il ${percent(FOLDS.cold[1] - 1, 0)} di luce in più di oggi, che il Sole non raggiungerà prima di due miliardi di anni.`,
  ];
  const show = (k, t) => {
    down.reveal(k ? 1 : t).fade(k ? 0.5 : 1);
    up.fade(k ? 1 : 0).reveal(k ? t : 0);
    now.fade(1);
  };
  return { scene, steps, show };
}
