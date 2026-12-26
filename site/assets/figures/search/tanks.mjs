// The four tanks of the first greenhouse, the pipes that somebody has fitted in haste, and under each one the box with
// its pointer.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { circle } from '../engine/space.mjs';
import { hull } from '../hull.mjs';

const TANKS = [
  { at: [120, 48], level: 22, colour: 'teal' },
  { at: [260, 44], level: 34, colour: 'teal' },
  { at: [150, 122], level: 16, colour: 'teal' },
  { at: [300, 118], level: 40, colour: 'red' },
];
const PIPES = [
  [0, 1],
  [1, 3],
  [3, 2],
  [2, 0],
  [0, 3],
];

export function figure() {
  const scene = new Scene(
    it`Quattro vasche sul ponte dell’Anfitrite, collegate da tubi in modo irregolare; davanti a ciascuna una cassetta con una lancetta, e in una l’acqua ha quasi raggiunto l’orlo`,
  );
  hull(scene);
  for (const [a, b] of PIPES)
    scene.wire(
      [
        [...TANKS[a].at, 5],
        [...TANKS[b].at, 5],
      ],
      'curve amber',
    );
  for (const { at, level, colour } of TANKS) {
    scene.disc([...at, 0], 30, level, colour);
    scene.wire(circle([...at, 46], 30), 'curve');
    for (const [dx, dy] of [
      [-30, 0],
      [30, 0],
      [0, 30],
    ])
      scene.wire(
        [
          [at[0] + dx, at[1] + dy, 0],
          [at[0] + dx, at[1] + dy, 46],
        ],
        'track',
      );
    const box = [at[0] + 30, at[1] + 14];
    scene.box([...box, 0], [18, 14, 16], 'amber');
    scene.wire(
      [
        [box[0] + 9, box[1] + 7, 16],
        [box[0] + 15, box[1] + 1, 28],
      ],
      'curve',
    );
  }
  scene.plate([...TANKS[0].at, 46], [-60, -56], it`vasca`, 'teal');
  scene.plate([...TANKS[3].at, 46], [70, -40], it`vicina all’orlo`, 'red');
  scene.plate([TANKS[2].at[0] + 39, TANKS[2].at[1] + 21, 28], [-70, 92], it`selettore`, 'amber');
  return { scene };
}
