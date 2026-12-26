// Every office stands at a point of this plane: how many strangers it discovers and how many false alarms it gives. A
// threshold moves it along a curve; the memory moves the curve.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BALANCE } from './measured.mjs';

export function figure() {
  const scene = new Sheet(
    it`Due curve nel piano dei falsi allarmi e delle scoperte: chiedendo meno copie si scopre di più e si sbaglia di più; con la memoria la curva si trova più in alto`,
  );
  const at = plot(
    scene,
    { x: [0, 1.5, it`falsi allarmi al giorno`], y: [0.2, 0.8, it`schede estranee scoperte`] },
    {
      x: [0, 0.5, 1, 1.5].map(v => [v, number(v)]),
      y: [0.2, 0.4, 0.6, 0.8].map(v => [v, percent(v, 0)]),
    },
  );
  for (const [list, colour, shift] of [
    [BALANCE.mindful, 'amber', [0, -13]],
    [BALANCE.forgetful, 'blue', [10, 22]],
  ]) {
    scene.wire(list.map(at), 'curve ' + colour);
    list.forEach((point, i) => {
      const [x, y] = at(point);
      scene.ring([x, y], 5, colour);
      if (i < 3) scene.text([x + shift[0], y + shift[1]], String(i + 1), 'quiet');
    });
  }
  scene.key(
    [0, 330],
    [
      ['amber', it`venti posti riservati alla memoria`],
      ['blue', it`nessuna memoria`],
    ],
  );
  scene.text([0, 402], it`I numeri accanto ai cerchi sono le copie richieste per un allarme.`, 'start quiet');
  return { scene };
}
