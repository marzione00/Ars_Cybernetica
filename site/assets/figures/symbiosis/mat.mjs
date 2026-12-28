// A microbial mat, cut through: a few millimetres in which each trade lives on the refuse of the one above or below.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const WIDTH = 500;
const HEIGHT = 52;
/** The layers from the light downwards: who lives there, what it takes and what it leaves. */
const LAYERS = [
  ['green', it`cianobatteri`, it`prendono luce e acqua, lasciano ossigeno`],
  ['blue', it`batteri che respirano`, it`prendono ossigeno e resti, lasciano anidride carbonica`],
  ['red', it`batteri purpurei`, it`prendono la luce rimasta e lo zolfo ridotto`],
  ['amber', it`batteri del solfato`, it`prendono solfato e resti, lasciano zolfo ridotto`],
  ['teal', it`produttori di metano`, it`prendono idrogeno e anidride carbonica`],
];
/** How deep, in layers, the oxygen reaches by day and by night. */
export const DEPTHS = { day: 2.2, night: 0.15 };

export function figure() {
  const scene = new Sheet(
    it`Un tappeto microbico in sezione, spesso pochi millimetri: dall’alto cianobatteri, batteri che respirano, batteri purpurei, batteri del solfato e produttori di metano, con il confine dell’ossigeno che di giorno scende e di notte risale`,
  );
  const layers = LAYERS.map(([colour, name, trade], i) => {
    const y = i * (HEIGHT + 4);
    return [
      scene.cell([0, y], [WIDTH, HEIGHT], '', colour),
      scene.text([WIDTH / 2, y + 20], name),
      scene.text([WIDTH / 2, y + 43], trade),
    ];
  });
  const edge = scene.wire(
    [
      [-16, 0],
      [WIDTH + 16, 0],
    ],
    'curve blue',
  );
  const name = scene.text([-22, 5], it`ossigeno`, 'end');
  const steps = [
    it`In cima la luce è intera. I cianobatteri scompongono l’acqua, e l’ossigeno che ne buttano via scende di un paio di millimetri.`,
    it`Sotto arriva soltanto la luce che i primi non hanno usato, di un colore diverso, e altri batteri sanno servirsene. Più in basso non vi è luce né ossigeno, e si vive dei resti di chi sta sopra.`,
    it`Di notte nessuno produce ossigeno, e il confine risale quasi fino alla superficie. Lo zolfo ridotto lo segue, e chi non può muoversi deve sopportarlo.`,
  ];
  const show = (k, t) => {
    layers.forEach((parts, i) => {
      for (const part of parts) part.fade(k > 0 || i < 2 ? 1 : 0.25);
    });
    const depth =
      k === 0 ? DEPTHS.day * t : k === 1 ? DEPTHS.day : DEPTHS.day + (DEPTHS.night - DEPTHS.day) * t;
    const y = depth * (HEIGHT + 4) - 2;
    edge.shift([0, y]);
    name.shift([0, y]);
  };
  return { scene, steps, show };
}
