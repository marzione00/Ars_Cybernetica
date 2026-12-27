// The gain of a guest according to how hard it presses its host, for three shares of inheritance: the summit moves
// towards mildness, and beyond a border the host gains too.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BORDER, GIFT, best, gain, profit } from './model.mjs';

const SHARES = [
  { v: 0.5, colour: 'red' },
  { v: BORDER, colour: 'amber' },
  { v: 0.9, colour: 'blue' },
];

export function figure() {
  const scene = new Sheet(
    it`Tre curve con una cima ciascuna: quanto più spesso l’inquilino viene ereditato, tanto più la cima si sposta verso una pressione debole; una linea verticale segna la pressione oltre la quale chi ospita perde`,
  );
  const top = v => gain(best(v), v);
  const at = plot(
    scene,
    {
      x: [0, 1, it`pressione su chi ospita, uno è la massima`],
      y: [-1.2, 0.1, it`guadagno dell’inquilino, rispetto alla propria cima`],
    },
    { x: [0, 0.25, 0.5, 0.75, 1].map(v => [v, number(v, 2)]), y: [-1, -0.5, 0].map(v => [v, number(v, 1)]) },
  );
  scene.wire([at([GIFT, -1.2]), at([GIFT, 0.1])], 'track dashed');
  scene.text([at([GIFT, 0])[0] + 8, 252], it`oltre, chi ospita perde`, 'start quiet');
  const curves = SHARES.map(({ v, colour }) => [
    scene.wire(
      along(0.02, 1, a => gain(a, v) - top(v))
        .filter(([, y]) => y >= -1.2)
        .map(at),
      `curve ${colour}`,
    ),
    scene.ring(at([best(v), 0]), 8, colour),
  ]);
  scene.key(
    [0, 330],
    SHARES.map(({ v, colour }) => [colour, it`ereditato nel ${percent(v)} dei casi`]),
  );
  const steps = [
    it`Se una nuova casa su due viene contagiata e l’altra ereditata, conviene la pressione massima. Chi ospita perde ${number(-profit(0.5), 2)}.`,
    it`Con due terzi di eredità la cima cade a ${number(best(BORDER), 1)}, dove ciò che l’inquilino dà e ciò che toglie si compensano.`,
    it`Con nove decimi di eredità conviene una pressione di ${number(best(0.9), 2)}, e chi ospita guadagna ${number(profit(0.9), 2)}. L’inquilino è rimasto egoista, e il suo interesse coincide quasi per intero con quello altrui.`,
  ];
  const show = (k, t) =>
    curves.forEach(([line, summit], i) => {
      line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1);
      summit.fade(i < k ? 1 : i === k && t > 0.6 ? (t - 0.6) / 0.4 : 0);
    });
  return { scene, steps, show };
}
