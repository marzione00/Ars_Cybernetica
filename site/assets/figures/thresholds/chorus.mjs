// A weak rhythm and a disorder, each too weak to change the climate by itself, and the two together.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [SIGNAL, NOISE, PERIOD, BY] = [0.25, 0.3, 100, 0.05];
/** The course of a climate with two valleys, at plus and minus one. */
export function course(signal, noise, time = 500) {
  let x = 1;
  const list = [];
  for (let i = 0; i <= time / BY; i++) {
    const t = i * BY;
    if (i % 10 === 0) list.push([t, x]);
    const wind = Math.sin(1.13 * t) + Math.sin(0.71 * t + 1) + Math.sin(1.9 * t + 2);
    x += BY * (x - x ** 3 + signal * Math.cos((2 * Math.PI * t) / PERIOD) + noise * wind);
  }
  return list;
}
export const CASES = [
  [SIGNAL, 0],
  [0, NOISE],
  [SIGNAL, NOISE],
];
export const jumps = list =>
  list.reduce(
    ([side, count], [, x]) => {
      const now = x > 0.5 ? 1 : x < -0.5 ? -1 : side;
      return [now, count + (now === side ? 0 : 1)];
    },
    [1, 0],
  )[1];

export function figure() {
  const scene = new Sheet(
    it`Tre andamenti di un clima con due stati: con il solo ritmo resta in quello caldo e ondeggia appena, con il solo disordine vi resta tremando, con entrambi passa dall’uno all’altro a ogni mezzo periodo`,
  );
  const at = plot(
    scene,
    { x: [0, 500, it`migliaia di anni`], y: [-1.6, 1.6, it`stato del clima`] },
    {
      x: [0, 100, 200, 300, 400, 500].map(v => [v, whole(v)]),
      y: [
        [-1, it`freddo`],
        [1, it`caldo`],
      ],
    },
  );
  const lines = CASES.map(([signal, noise], i) =>
    scene.wire(course(signal, noise).map(at), `curve ${['amber', 'red', 'blue'][i]}`),
  );
  const steps = [
    it`L’orbita della Terra cambia forma con un ritmo di centomila anni, e la luce ricevuta varia di pochissimo. Da solo questo ritmo muove appena il clima.`,
    it`Le stagioni diseguali, le correnti e i vulcani aggiungono un disordine senza ritmo. Neppure questo, da solo, è sufficiente.`,
    it`Insieme bastano. Quando il ritmo abbassa la cresta il disordine la supera, e il clima passa nell’altra valle. Dal disordine nasce una regolarità che nessuno dei due possedeva.`,
  ];
  const show = (k, t) => lines.forEach((line, i) => line.fade(i === k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
