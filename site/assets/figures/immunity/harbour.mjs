// The harbour of Themis: the greenhouses, the health office, the cards that the boats bring, the empty house.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';
import { island } from '../island.mjs';

export function figure() {
  const scene = new Scene(
    it`Il porto di Themis, con le serre, la casa vuota del governatore e l’ufficio di sanità al quale arrivano le schede`,
  );
  island(scene);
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
  // The house of the governor: a roof, and a door that is only an outline.
  scene.box([350, 28, 0], [56, 52, 34], '');
  scene.box([344, 22, 34], [68, 64, 5], '');
  scene.box([356, 34, 39], [44, 40, 8], '');
  scene.wire(
    [
      [368, 80, 0],
      [368, 80, 26],
      [388, 80, 26],
      [388, 80, 0],
    ],
    'curve amber dashed',
  );
  // The office and the cards.
  scene.box([300, 104, 0], [58, 40, 30], 'amber');
  scene.box([296, 100, 30], [66, 48, 4], 'amber');
  for (let i = 0; i < 5; i++) scene.box([96 + i * 38, 118, 0], [5, 26, 30], i === 2 ? 'red' : 'blue');
  scene.plate([170, 52, 40], [-120, -62], it`serre`, 'blue');
  scene.plate([388, 80, 20], [70, -50], it`casa vuota`, 'amber');
  scene.plate([329, 124, 34], [60, 92], it`ufficio di sanità`, 'amber');
  return { scene };
}
