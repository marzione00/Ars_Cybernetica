// The Amphitrite: the greenhouses, the health office at the landing stage, the cards that come on board.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';

export function figure() {
  const scene = new Scene(
    it`Il ponte dell’Anfitrite, con le serre, la torre del timone vuota e l’ufficio di sanità al quale arrivano le schede`,
  );
  const hull = [
    [0, 40],
    [60, 0],
    [430, 0],
    [500, 80],
    [430, 160],
    [60, 160],
    [0, 120],
  ];
  // The sea and the hull.
  for (const [i, dy] of [186, 206, 226].entries())
    scene.wire(
      [
        [40 + i * 60, dy, -34],
        [330 + i * 50, dy, -34],
      ],
      'axis',
    );
  const side = z => hull.map(([x, y]) => [x, y, z]);
  const lower = side(-34);
  const upper = side(0);
  for (const i of [3, 4, 5]) scene.tile([upper[i], upper[i + 1], lower[i + 1], lower[i]], 'board');
  scene.tile(upper, '');
  // Three greenhouses.
  for (const x of [84, 170, 256]) {
    scene.disc([x, 52, 0], 34, 6, 'blue');
    for (const k of [0.92, 0.66, 0.3])
      scene.wire(circle([x, 52, 6 + 32 * Math.sqrt(1 - k * k)], 32 * k), 'curve blue');
    for (const across of ['xz', 'yz'])
      scene.wire(circle([x, 52, 6], 32, { across, from: 0, to: 0.5 }), 'curve blue');
    for (const [dx, dy] of [
      [-10, 4],
      [8, -8],
      [6, 12],
    ])
      scene.ball([x + dx, 52 + dy, 13], 4, 'teal');
  }
  // The tower, with an empty ring where the wheel should be.
  scene.box([350, 28, 0], [52, 52, 48], '');
  scene.box([344, 22, 48], [64, 64, 5], '');
  scene.wire(circle([376, 54, 80], 20, { across: 'yz' }), 'curve amber dashed');
  scene.wire(
    [
      [376, 54, 53],
      [376, 54, 60],
    ],
    'curve',
  );
  // The office and the cards.
  scene.box([300, 104, 0], [58, 40, 30], 'amber');
  scene.box([296, 100, 30], [66, 48, 4], 'amber');
  for (let i = 0; i < 5; i++) scene.box([96 + i * 38, 118, 0], [5, 26, 30], i === 2 ? 'red' : 'blue');
  scene.plate([170, 52, 40], [-120, -62], it`serre`, 'blue');
  scene.plate([376, 54, 100], [30, -26], it`il timone mancante`, 'amber');
  scene.plate([329, 124, 34], [60, 92], it`ufficio di sanità`, 'amber');
  return { scene };
}
