// The loops of the Earth in the order of their speed: those that aggravate are quick, the one that corrects is slow.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Name, the powers of ten of the years between which it acts, and whether it corrects. */
const LOOPS = [
  [it`vapore acqueo`, -1.6, -1, false],
  [it`neve e ghiaccio marino`, -0.5, 1, false],
  [it`calotte di ghiaccio`, 3, 4, false],
  [it`acqua profonda del mare`, 2, 3.3, true],
  [it`calcare del fondo`, 3.5, 4.2, true],
  [it`rocce e vulcani`, 5.3, 6.3, true],
];
const [LEFT, STEP, FROM, ROW] = [190, 48, -2, 34];

export function figure() {
  const scene = new Sheet(
    it`Sei anelli del clima su una scala dei tempi che va da giorni a milioni di anni: il vapore, la neve e il ghiaccio aggravano le variazioni e agiscono rapidamente; il mare profondo, il calcare e le rocce le riducono, e l’ultimo impiega centinaia di migliaia di anni`,
  );
  const x = power => LEFT + (power - FROM) * STEP;
  const rows = LOOPS.map(([name, from, to, corrects], i) => [
    scene.text([LEFT - 16, i * ROW + 17], name, 'end'),
    scene.cell([x(from), i * ROW], [x(to) - x(from), 24], '', corrects ? 'blue' : 'red'),
  ]);
  const foot = LOOPS.length * ROW + 6;
  scene.wire(
    [
      [LEFT, foot],
      [x(7), foot],
    ],
    'axis',
  );
  const MARKS = [
    [-2, it`giorni`],
    [0, it`un anno`],
    [2, it`cento`],
    [4, it`diecimila`],
    [6, it`un milione`],
  ];
  for (const [power, text] of MARKS) scene.text([x(power), foot + 22], text, 'quiet');
  scene.key(
    [LEFT, foot + 48],
    [
      ['red', it`aggrava la variazione`],
      ['blue', it`la riduce`],
    ],
  );
  const steps = [
    it`Gli anelli rapidi aggravano. Un’aria più calda contiene più vapore, che trattiene altro calore, e un mare che si scalda perde il ghiaccio che rimandava la luce.`,
    it`Quelli che riducono la variazione agiscono più tardi. Il mare assorbe una parte dell’anidride carbonica in secoli, il calcare del fondo in millenni, le rocce la riportano indietro in centinaia di migliaia di anni.`,
  ];
  const show = (k, t) =>
    rows.forEach((parts, i) =>
      parts.forEach(part => part.fade(k ? (LOOPS[i][3] ? t : 1) : LOOPS[i][3] ? 0 : 1)),
    );
  return { scene, steps, show };
}
