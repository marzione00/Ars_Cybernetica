// The second signal: recognition alone does not raise the alarm, unless something is being damaged.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';

export function figure() {
  const scene = new Scene(
    it`Due lampade, il riconoscimento e il danno, collegate a una campana che suona soltanto quando sono accese entrambe`,
  );
  scene.board([460, 220]);
  const wires = [
    [
      [92, 60, 0],
      [230, 60, 0],
      [230, 95, 0],
    ],
    [
      [92, 165, 0],
      [230, 165, 0],
      [230, 130, 0],
    ],
  ].map(points => scene.wire(points, 'curve'));
  const out = scene.wire(
    [
      [262, 112, 0],
      [370, 112, 0],
    ],
    'curve',
  );
  const lamp = y => {
    scene.disc([70, y, 0], 26, 14, '');
    return scene.disc([70, y, 14], 18, 26, 'blue');
  };
  const lamps = [lamp(60), lamp(165)];
  scene.box([200, 86, 0], [60, 52, 26], 'teal');
  scene.engrave([230, 118, 26], '&', { size: 24 });
  scene.disc([392, 112, 0], 34, 12, '');
  const bell = scene.disc([392, 112, 12], 24, 34, 'amber');
  scene.plate([70, 60, 40], [-30, -50], it`riconoscimento`, 'blue');
  scene.plate([70, 165, 40], [-76, 34], it`segnale di danno`, 'blue');
  scene.plate([392, 112, 46], [36, -46], it`allarme`, 'amber');
  const CASES = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ];
  const steps = [
    it`Nessun rilevatore reagisce e nulla è danneggiato. Il sistema tace.`,
    it`Un rilevatore riconosce una stringa ignota, per esempio un programma appena aggiornato. In assenza di danni l’allarme rimane spento, e il rilevatore si può ritirare.`,
    it`Si osserva un danno, senza che alcun rilevatore ne indichi la causa. Un guasto della macchina produce questo caso, e il rimedio va cercato altrove.`,
    it`Il riconoscimento e il danno si presentano insieme. L’allarme suona, e indica quale stringa isolare.`,
  ];
  const show = (k, t) => {
    const before = CASES[Math.max(0, k - 1)];
    const level = CASES[k].map((on, i) => mix(before[i], on, t));
    lamps.forEach((one, i) => one.colour(level[i] > 0.5 ? 'blue lit' : ''));
    wires.forEach((one, i) => one.colour(level[i] > 0.5 ? 'blue' : ''));
    const ring = level[0] > 0.5 && level[1] > 0.5;
    out.colour(ring ? 'amber' : '');
    bell.colour(ring ? 'amber lit' : '');
  };
  return { scene, steps, show };
}
