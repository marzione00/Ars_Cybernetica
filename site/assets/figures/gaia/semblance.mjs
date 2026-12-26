// What an observer would measure on a planet that has lasted by chance: the temperature seems to be called back.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { RETURN } from './measured.mjs';

export function figure() {
  const scene = new Sheet(
    it`La variazione media della temperatura nei cento milioni di anni successivi, secondo la temperatura di partenza, per i soli pianeti rimasti abitabili: positiva quando fa freddo, nulla al centro, negativa quando fa caldo`,
  );
  const at = plot(
    scene,
    {
      x: [-10, 60, it`temperatura di partenza, in gradi`],
      y: [-10, 10, it`variazione media nei cento milioni di anni seguenti`],
    },
    {
      x: [-10, 0, 10, 20, 30, 40, 50, 60].map(v => [v, whole(v)]),
      y: [-10, -5, 0, 5, 10].map(v => [v, whole(v)]),
    },
  );
  const bars = RETURN.map((change, i) => {
    const [x, y] = at([-10 + 10 * i, Math.max(change, 0)]);
    const [right, foot] = at([10 * i, Math.min(change, 0)]);
    return scene.cell([x + 6, y], [right - x - 12, Math.max(2, foot - y)], '', change > 0 ? 'blue' : 'red');
  });
  const steps = [
    it`Si prendono i pianeti senza alcuna retroazione che sono rimasti abitabili per tre miliardi di anni, e se ne esamina la storia.`,
    it`Quando la temperatura era fra 50 e 60 gradi, nei cento milioni di anni seguenti è diminuita in media di ${number(-RETURN[6], 1)} gradi. Quando era sotto zero è aumentata di ${number(RETURN[0], 1)}.`,
    it`Sembra un termostato. È l’effetto della scelta. Quelli la cui temperatura, vicina al limite, ha continuato nella stessa direzione non sono fra i pianeti esaminati.`,
  ];
  const show = (k, t) =>
    bars.forEach((bar, i) =>
      bar.fade(
        k === 0
          ? 0.15
          : k === 1
            ? i === 0 || i === 6
              ? 0.15 + 0.85 * t
              : 0.15
            : i === 0 || i === 6
              ? 1
              : 0.15 + 0.85 * t,
      ),
    );
  return { scene, steps, show };
}
