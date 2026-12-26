// The descendants of one card. Each machine has four links; before it is found out it passes a copy along half of them.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';

const GENERATIONS = 4;
const [ACROSS, HIGH, R] = [165, 300, 11];

export function figure() {
  const scene = new Sheet(
    it`La discendenza di una scheda: una macchina ne colpisce due, le due ne colpiscono quattro, le quattro otto`,
  );
  const place = (g, i) => [g * ACROSS, HIGH * ((i + 0.5) / 2 ** g)];
  const levels = Array.from({ length: GENERATIONS }, (_, g) => {
    const parts = [];
    for (let i = 0; i < 2 ** g; i++) {
      const [x, y] = place(g, i);
      if (g) parts.push(scene.wire([place(g - 1, i >> 1), [x, y]], 'curve red'));
      // The links along which no copy has passed end in the void.
      if (g < GENERATIONS - 1)
        for (const side of [-1, 1])
          parts.push(
            scene.wire(
              [
                [x, y],
                [x + 44, y + side * mix(46, 13, g / 2)],
              ],
              'track dashed',
            ),
          );
    }
    for (let i = 0; i < 2 ** g; i++) parts.push(scene.ring(place(g, i), R, 'red'));
    parts.push(scene.text([g * ACROSS, HIGH + 34], whole(2 ** g)));
    return parts;
  });
  scene.text(
    [(ACROSS * (GENERATIONS - 1)) / 2, HIGH + 62],
    it`macchine colpite in ogni generazione`,
    'quiet',
  );
  const steps = [
    it`Una sola macchina porta la scheda. Ne scambia con altre quattro, e viene scoperta in media dopo quattro giorni.`,
    it`Prima di essere scoperta ha passato una copia lungo due dei suoi quattro collegamenti. Gli altri due sono rimasti intatti.`,
    it`Ciascuna delle due macchine colpite si trova nella stessa condizione della prima, e ne colpisce altre due.`,
    it`Alla terza generazione le copie nuove sono otto. Finché le macchine da colpire abbondano, il numero raddoppia a ogni passaggio.`,
  ];
  const show = (k, t) =>
    levels.forEach((parts, g) => parts.forEach(part => part.fade(g < k ? 1 : g === k ? (k ? t : 1) : 0)));
  return { scene, steps, show };
}
