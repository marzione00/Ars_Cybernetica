// The engine room of Themis: the flywheel, the two balls that turn with it, the valve of the steam, and the
// empty line in the register of offices.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';
import { island } from '../island.mjs';

export function figure() {
  const scene = new Scene(
    it`La sala della macchina di Themis: la caldaia, il volano, il regolatore con due sfere che comanda la valvola del vapore, e il registro delle cariche con una riga in bianco`,
  );
  island(scene);
  // The boiler and the pipe of the steam.
  scene.disc([92, 76, 0], 40, 46, 'red');
  scene.disc([92, 76, 46], 14, 12, 'red');
  scene.wire(
    [
      [92, 76, 58],
      [92, 76, 74],
      [214, 76, 74],
      [214, 76, 30],
    ],
    'curve red',
  );
  scene.box([200, 62, 0], [28, 28, 30], 'amber');
  // The governor: a post, two arms, two balls, and the rod that reaches the valve.
  scene.wire(
    [
      [262, 60, 0],
      [262, 60, 92],
    ],
    'curve',
  );
  for (const side of [-1, 1]) {
    const ball = [262 + side * 24, 60 - side * 10, 58];
    scene.wire([[262, 60, 92], ball], 'curve blue');
    scene.ball(ball, 8, 'blue');
  }
  scene.wire(
    [
      [262, 60, 40],
      [214, 76, 40],
    ],
    'curve blue dashed',
  );
  // The flywheel.
  scene.box([318, 92, 0], [64, 14, 10], '');
  for (const r of [44, 36]) scene.wire(circle([350, 99, 50], r, { across: 'xz' }), 'curve teal');
  for (const k of [0, 1, 2]) {
    const [u, v] = [Math.cos((k * Math.PI) / 3), Math.sin((k * Math.PI) / 3)].map(value => 36 * value);
    scene.wire(
      [
        [350 - u, 99, 50 - v],
        [350 + u, 99, 50 + v],
      ],
      'curve teal',
    );
  }
  scene.plate([92, 76, 74], [-70, -60], it`caldaia`, 'red');
  scene.plate([262, 60, 92], [-10, -58], it`regolatore`, 'blue');
  scene.plate([350, 99, 94], [50, -40], it`volano`, 'teal');
  scene.plate([430, 120, 0], [10, 76], it`governatore: . . . . . .`, 'amber');
  return { scene };
}
