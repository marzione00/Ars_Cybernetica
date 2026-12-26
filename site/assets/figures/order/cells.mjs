// A layer of liquid heated from below: still under a threshold, then divided into cells that turn alternately.
import { it } from '../../common/i18n.mjs';
import { circle } from '../engine/space.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDTH, HEIGHT, CELLS] = [560, 110, 5];

export function figure() {
  const scene = new Sheet(
    it`Uno strato di liquido fra due piastre, più calda quella inferiore: sotto la soglia il calore sale e il liquido è fermo, oltre la soglia si formano celle che ruotano in versi alternati`,
  );
  const above = scene.cell([0, -16], [WIDTH, 14], '', 'teal');
  const below = scene.cell([0, HEIGHT + 2], [WIDTH, 14], '', 'red');
  scene.wire(
    [
      [0, 0],
      [0, HEIGHT],
    ],
    'axis',
  );
  scene.wire(
    [
      [WIDTH, 0],
      [WIDTH, HEIGHT],
    ],
    'axis',
  );
  const heat = Array.from({ length: 9 }, (_, i) =>
    scene.arrow([34 + i * 62, HEIGHT - 12], [34 + i * 62, 14], 'arrow red'),
  );
  const wide = WIDTH / CELLS;
  // Each cell is an ellipse with an arrow head on the side where the liquid rises.
  const cells = [1, -1].map(first =>
    Array.from({ length: CELLS }, (_, i) => {
      const turn = i % 2 ? -first : first;
      const [cx, cy] = [(i + 0.5) * wide, HEIGHT / 2];
      const ring = circle([0, 0, 0], 1).map(([u, v]) => [cx + u * wide * 0.4, cy + v * HEIGHT * 0.4]);
      const side = cx + turn * wide * 0.4;
      return [
        scene.wire(ring, `curve ${turn > 0 ? 'blue' : 'amber'}`),
        scene.arrow([side, cy + 8], [side, cy - 10], `arrow ${turn > 0 ? 'blue' : 'amber'}`),
      ];
    }).flat(),
  );
  scene.text([0, -30], it`piastra fredda`, 'start quiet');
  scene.text([0, HEIGHT + 40], it`piastra calda`, 'start quiet');
  const steps = [
    it`La differenza di temperatura è piccola. Il calore attraversa il liquido, che rimane fermo e uguale in ogni punto.`,
    it`Oltre una soglia precisa il liquido si mette in moto e si divide in celle larghe circa quanto lo strato è alto. Celle vicine ruotano in versi opposti.`,
    it`Ripetendo l’esperimento la soglia è la stessa, mentre il verso della prima cella può essere l’altro. Lo decide un disturbo troppo piccolo per essere osservato.`,
  ];
  const show = (k, t) => {
    above.fade(1);
    below.fade(k ? 1 : 0.55);
    heat.forEach(one => one.fade(k === 0 ? 0.8 : k === 1 ? 0.8 * (1 - t) : 0));
    cells[0].forEach(one => one.fade(k === 1 ? t : k === 2 ? 1 - t : 0));
    cells[1].forEach(one => one.fade(k === 2 ? t : 0));
  };
  return { scene, steps, show };
}
