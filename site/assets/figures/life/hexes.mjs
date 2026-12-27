// Forms on hexagons under the rule of Bays: none stands still. The pair, the ring, the rose, the glider.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch, follow } from './patch.mjs';

const [WIDE, SIZE, GAP] = [17, 10, 10];
const LONG = [0, 1, 15, 45];

export function figure() {
  const scene = new Sheet(
    it`Quattro riquadri di esagoni: la coppia, che si gira a ogni generazione; l’anello, che si ripete ogni tre; la rosa, ogni quindici; l’aliante, che ogni cinque ritorna uguale un posto più in là`,
  );
  const kinds = [
    ['pair', it`coppia`, 'blue', [30, 30]],
    ['ring', it`anello`, 'teal', [30, 30]],
    ['rose', it`rosa`, 'red', [30, 30]],
    ['glider', it`aliante`, 'amber', [27, 34]],
  ].map(([name, title, colour, point], i) => {
    const left = i * ((WIDE + 0.5) * SIZE + GAP);
    const patch = new Patch(scene, {
      lattice: 'hexagon',
      wide: WIDE,
      high: 18,
      size: SIZE,
      corner: [left, 0],
    });
    scene.text([left + ((WIDE + 0.5) * SIZE) / 2, patch.measures[1] + 22], title);
    return { patch, colour, at: follow('hexagon', name, { point, corner: [22, 22] }) };
  });
  const count = scene.text([2 * (WIDE + 0.5) * SIZE + 1.5 * GAP, -14], '', 'quiet');
  const steps = [
    it`Quattro forme sugli esagoni. La coppia da sola è quasi i tre quarti di ciò che resta alla fine di una partita cominciata a caso.`,
    it`Dopo una generazione sono cambiate tutte. Con questa regola nulla può restare fermo.`,
    it`Dopo quindici la rosa è ritornata a dodici posti. Nel frattempo ne aveva occupati fino a sessantasei.`,
    it`Dopo quarantacinque la rosa ha compiuto tre giri, e l’aliante si è spostato di nove posti.`,
  ];
  const show = (k, t) => {
    const from = k ? LONG[k - 1] : 0;
    const now = Math.round(from + (LONG[k] - from) * t);
    for (const { patch, colour, at } of kinds) patch.fill(at(now), colour);
    count.write(it`generazione ${whole(now)}`);
  };
  return { scene, steps, show };
}
