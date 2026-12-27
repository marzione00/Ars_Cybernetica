// The two strengths as a plane: under the line the engine comes to rest, above it the oscillations grow.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mixPoint } from '../engine/space.mjs';
import { strongest } from './model.mjs';

const PLACES = [
  [0, 3],
  [0, 8],
  [25, 8],
  [25, 28],
  [60, 28],
];

export function figure() {
  const scene = new Sheet(
    it`Un piano con la forza della prima ruota in orizzontale e la rapidità della seconda in verticale; una retta che sale separa la regione in cui la velocità si stabilizza da quella in cui oscilla sempre di più`,
  );
  const at = plot(
    scene,
    {
      x: [0, 75, it`forza della prima ruota`],
      y: [0, 60, it`rapidità della seconda`],
    },
    { x: [0, 25, 50, 75].map(v => [v, whole(v)]), y: [0, 20, 40, 60].map(v => [v, whole(v)]) },
  );
  scene.tile([at([0, 0]), at([0, strongest(0)]), at([75, strongest(75)]), at([75, 0])], 'blue');
  scene.wire([at([0, strongest(0)]), at([75, strongest(75)])], 'curve blue');
  scene.text(at([57, 10]), it`la macchina si assesta`, '');
  scene.text(at([18, 46]), it`la macchina oscilla`, '');
  const mark = scene.ring([0, 0], 9, 'amber lit');
  const steps = [
    it`Una seconda ruota lenta, senza la prima. La macchina ritrova la propria velocità, dopo qualche oscillazione.`,
    it`Più rapida supera il limite di ${number(strongest(0), 1)}, e le oscillazioni crescono.`,
    it`Aggiungendo la prima ruota, con una forza di 25, la stessa rapidità ritorna accettabile. Il limite è salito a ${number(strongest(25), 1)}.`,
    it`Anche con la prima ruota vi è una rapidità eccessiva.`,
    it`Rinforzando la prima il punto rientra nella regione stabile.`,
  ];
  const show = (k, t) => mark.shift(at(mixPoint(PLACES[Math.max(0, k - 1)], PLACES[k], t)));
  return { scene, steps, show };
}
