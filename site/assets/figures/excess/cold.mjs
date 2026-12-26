// The experiment of Donath and Landsteiner (1904): the serum and the red cells of the same patient, chilled and then
// warmed. Either temperature alone leaves the cells whole.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

const TUBES = [80, 230, 380];
const CELLS = [
  [-12, -8, 22],
  [10, -10, 28],
  [-6, 10, 40],
  [13, 8, 50],
  [0, -2, 62],
];
/** The temperature of the three tubes at each moment. */
const HEAT = [
  [20, 20, 20],
  [0, 37, 0],
  [0, 37, 37],
];

export function figure() {
  const scene = new Scene(
    it`Tre provette con il siero e i globuli rossi dello stesso malato: una resta al freddo, una al caldo, la terza passa dal freddo al caldo, e soltanto in questa i globuli si dissolvono`,
  );
  scene.board([460, 150]);
  scene.room([TUBES[0], 75, 150]);
  const tubes = TUBES.map(x => {
    const bath = scene.disc([x, 75, 0], 44, 14, '');
    const glass = scene.disc([x, 75, 14], 27, 74, 'teal');
    glass.fade(0.45);
    const cells = CELLS.map(([dx, dy, z]) => scene.ball([x + dx, 75 + dy, z + 14], 7, 'red'));
    const heat = scene.text([x, 75, 128], '', '');
    return { bath, glass, cells, heat };
  });
  const steps = [
    it`Tre provette contengono il siero e i globuli rossi della stessa persona. A temperatura ambiente non si osserva nulla.`,
    it`La prima e la terza vengono immerse nel ghiaccio, la seconda è scaldata a trentasette gradi. Al freddo una sostanza del siero si lega ai globuli, che restano interi.`,
    it`La terza provetta viene riportata a trentasette gradi, e i suoi globuli si dissolvono. Occorrono il freddo e poi il caldo, come nel sangue che dalle mani gelate ritorna verso il centro del corpo.`,
  ];
  const show = (k, t) => {
    const before = HEAT[Math.max(0, k - 1)];
    tubes.forEach(({ bath, glass, cells, heat }, i) => {
      const degrees = Math.round(mix(before[i], HEAT[k][i], t));
      bath.colour(degrees < 10 ? 'teal lit' : degrees > 30 ? 'amber lit' : '');
      heat.write(`${degrees} °C`);
      const whole = k === 2 && i === 2 ? 1 - t : 1;
      cells.forEach(cell => cell.fade(whole));
      glass.colour(whole < 0.5 ? 'red' : 'teal');
    });
  };
  return { scene, steps, show };
}
