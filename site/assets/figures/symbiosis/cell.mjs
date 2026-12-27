// A cell with a nucleus, seen from above: a room in which two kinds of old guests have stayed.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';

const [CX, CY] = [160, 120];
const BREATHERS = [
  [66, 96, 0.5],
  [110, 52, 0.1],
  [96, 176, 2.6],
  [236, 176, 0.7],
  [158, 200, 0],
];
const GREENS = [
  [196, 46],
  [250, 104],
  [204, 160],
  [56, 142],
];

/** A bacterium that has stayed: a long body with its own thread of genes. */
function breather(scene, [x, y, turn]) {
  const along = k => [x + 17 * k * Math.cos(turn), y + 17 * k * Math.sin(turn)];
  for (const k of [-1, -0.5, 0, 0.5, 1]) scene.disc([...along(k), 8], 9, 9, 'red');
  scene.wire(
    Array.from({ length: 9 }, (_, i) => [...along(-1 + i / 4), 19 + (i % 2 ? 3 : 0)]),
    'curve amber',
  );
}

export function figure() {
  const scene = new Scene(
    it`Una cellula vista dall’alto: al centro il nucleo, intorno cinque mitocondri allungati e quattro cloroplasti rotondi, ciascuno con un proprio filo di geni`,
  );
  scene.disc([CX, CY, 0], 142, 8, 'board');
  scene.wire(circle([CX, CY, 8], 142), 'curve blue');
  scene.wire(circle([CX, CY, 14], 142), 'track');
  const order = [
    ...BREATHERS.map(at => ({ at, draw: breather })),
    ...GREENS.map(at => ({
      at,
      draw: (one, [x, y]) => {
        one.disc([x, y, 8], 19, 10, 'blue');
        one.disc([x, y, 18], 9, 3, 'blue');
        one.wire(circle([x, y, 22], 5, { to: 0.8 }), 'curve amber');
      },
    })),
    {
      at: [150, 112],
      draw: (one, [x, y]) => {
        one.disc([x, y, 8], 36, 18, 'teal');
        one.disc([x, y, 26], 15, 5, 'teal');
      },
    },
  ].sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1]);
  for (const { at, draw } of order) draw(scene, at);
  scene.plate([150, 112, 31], [-30, -120], it`nucleo`, 'teal');
  scene.plate([66, 96, 20], [-54, -50], it`antico batterio`, 'red');
  scene.plate([250, 104, 21], [60, -34], it`antica alga`, 'blue');
  return { scene };
}
