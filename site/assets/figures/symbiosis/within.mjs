// The guest that the body does not see as long as it is indoors, and takes for an invader when a wound lets it out.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const CELL = [150, 120];
const PIECES = [
  [300, 60],
  [332, 118],
  [306, 176],
  [364, 82],
  [372, 152],
];

export function figure() {
  const scene = new Sheet(
    it`A sinistra una cellula con tre mitocondri, a destra una sentinella del sangue; quando la cellula si rompe i frammenti dei mitocondri raggiungono la sentinella, che li scambia per batteri`,
  );
  scene.room([0, 0], [600, 240]);
  const wall = scene.ring(CELL, 92, 'teal');
  const hole = scene.wire(
    [
      [234, 78],
      [250, 108],
      [230, 128],
      [248, 156],
    ],
    'curve red',
  );
  scene.ring([128, 112], 28, 'teal');
  const guests = [
    [190, 78],
    [186, 158],
    [100, 176],
  ].map(([x, y]) => scene.cell([x - 20, y - 9], [40, 18], '', 'red'));
  const guard = [scene.ring([500, 118], 44, 'blue'), scene.text([500, 182], it`sentinella`)];
  scene.text([150, 236], it`cellula`);
  const pieces = PIECES.map(() => scene.cell([-7, -4], [14, 8], '', 'red'));
  const alarm = [58, 72].map(r => scene.ring([500, 118], r, 'red'));
  const steps = [
    it`Finché la cellula è integra i suoi mitocondri restano al chiuso. Le sentinelle del sangue non li incontrano, e nulla indica che la loro origine sia estranea.`,
    it`Una ferita rompe molte cellule e versa nel sangue frammenti di mitocondri. Alcuni conservano tratti che nel resto del corpo non si trovano, e che i batteri possiedono.`,
    it`Le sentinelle rispondono come davanti a un’infezione. L’infiammazione che segue un trauma grave può somigliare a quella provocata dai batteri, e nel sangue di batteri non ve ne sono.`,
  ];
  const show = (k, t) => {
    wall.fade(1);
    hole.fade(k ? (k === 1 ? t : 1) : 0);
    guests.forEach((one, i) => one.fade(k && i < 2 ? 1 - 0.8 * (k === 1 ? t : 1) : 1));
    pieces.forEach((one, i) => {
      const [x, y] = PIECES[i];
      const share = k === 0 ? 0 : k === 1 ? t : 1;
      const on = k === 2 ? t : 0;
      one
        .shift([
          190 + (x - 190) * share + (460 - x) * 0.72 * on,
          118 + (y - 118) * share + (118 - y) * 0.6 * on,
        ])
        .fade(k ? share : 0);
    });
    alarm.forEach((one, i) => one.fade(k === 2 && t > 0.5 ? (t - 0.5) * 2 * (1 - 0.4 * i) : 0));
    guard.forEach(part => part.fade(1));
  };
  return { scene, steps, show };
}
