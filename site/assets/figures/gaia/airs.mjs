// What the air of three planets is made of: two at rest, one that something keeps away from rest.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Parts of a hundred, by volume. */
export const AIRS = [
  { planet: it`Venere`, parts: { carbon: 96.5, nitrogen: 3.5, oxygen: 0 } },
  { planet: it`Terra`, parts: { carbon: 0.04, nitrogen: 78.1, oxygen: 20.9 } },
  { planet: it`Marte`, parts: { carbon: 95, nitrogen: 2.8, oxygen: 0.2 } },
];
const GASES = [
  ['carbon', 'red', it`anidride carbonica`],
  ['nitrogen', '', it`azoto`],
  ['oxygen', 'blue', it`ossigeno`],
];
const [WIDTH, HIGH, STEP] = [440, 40, 66];

export function figure() {
  const scene = new Sheet(
    it`Composizione dell’aria di Venere, della Terra e di Marte: sul primo e sull’ultimo quasi soltanto anidride carbonica, sulla Terra azoto e ossigeno, con una traccia di anidride carbonica`,
  );
  const rows = AIRS.map(({ planet, parts }, i) => {
    const y = i * STEP;
    let x = 80;
    const made = [scene.text([66, y + 26], planet, 'end')];
    for (const [gas, colour] of GASES) {
      const wide = (parts[gas] / 100) * WIDTH;
      if (wide > 1) made.push(scene.cell([x, y], [wide, HIGH], '', colour));
      x += wide;
    }
    return made;
  });
  rows[1].push(scene.text([80 + WIDTH + 12, STEP + 26], it`ossigeno: ${percent(0.21)}`, 'start'));
  scene.key(
    [80, 3 * STEP + 12],
    GASES.map(([, colour, name]) => [colour, name]),
  );
  scene.room([660, 0]);
  const steps = [
    it`Venere e Marte. L’aria è formata dal gas più stabile fra quelli che quegli elementi possono comporre. Nulla reagisce più, e nulla cambia.`,
    it`Fra i due la Terra. L’ossigeno è un quinto dell’aria, benché reagisca con le rocce, con i gas dei vulcani e con ogni cosa che brucia. Qualcosa lo produce senza interruzione.`,
  ];
  const show = (k, t) => rows[1].forEach(part => part.fade(k ? t : 0));
  return { scene, steps, show };
}
