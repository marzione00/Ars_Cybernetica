// How many times each atom of carbon is used in a sealed jar, with plants alone and with someone who eats their refuse.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { jar } from './model.mjs';

const DAYS = 120;
export const ALONE = jar({ eaters: 0, days: DAYS });
export const TOGETHER = jar({ days: DAYS });

export function figure() {
  const scene = new Sheet(
    it`Quante volte il carbonio di un vaso sigillato è stato usato: con le sole piante la linea si ferma a uno, con chi consuma i loro resti continua a salire`,
  );
  const at = plot(
    scene,
    { x: [0, DAYS, it`giorni dalla chiusura del vaso`], y: [0, 6, it`volte che il carbonio è stato usato`] },
    { x: [0, 30, 60, 90, 120].map(v => [v, whole(v)]), y: [0, 1, 2, 3, 4, 5, 6].map(v => [v, whole(v)]) },
  );
  const lines = [
    [ALONE, 'red'],
    [TOGETHER, 'blue'],
  ].map(([course, colour]) =>
    scene.wire(
      course.map(({ t, turned }) => at([t, turned])),
      `curve ${colour}`,
    ),
  );
  scene.key(
    [0, 330],
    [
      ['red', it`piante sole`],
      ['blue', it`piante e chi ne consuma i resti`],
    ],
  );
  const steps = [
    it`Con le sole piante tutto il carbonio dell’aria finisce nei loro resti in una decina di giorni. È stato usato una volta, e non accade altro.`,
    it`Con pochi microbi che consumano i resti l’aria viene rifornita. Dopo ${whole(DAYS)} giorni il carbonio è stato usato ${number(TOGETHER.at(-1).turned, 1)} volte, e la linea continua a salire.`,
  ];
  const show = (k, t) => lines.forEach((line, i) => line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
