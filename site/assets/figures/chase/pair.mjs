// Two landscapes that depend on each other: whoever climbs on one moves the ground of the other.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { mixPoint } from '../engine/space.mjs';
import { SIDE, cells, climb, height } from './terrain.mjs';

const [STEP, TALL, APART] = [22, 120, 300];
const GROUND = 0.36; // the fitness at the foot of the columns

/** A landscape with its lower left corner in a place, and the point where its species stands. */
function land(scene, [x0, y0], landscape, colour) {
  const top = climb([4, 4], landscape).at(-1);
  for (const cell of cells) {
    const tall = (height(cell, landscape) - GROUND) * TALL;
    scene.box(
      [x0 + cell[0] * STEP, y0 + cell[1] * STEP, 0],
      [STEP - 3, STEP - 3, tall],
      tall > 28 ? colour : '',
    );
  }
  const half = (STEP - 3) / 2;
  return [
    x0 + top[0] * STEP + half,
    y0 + top[1] * STEP + half,
    (height(top, landscape) - GROUND) * TALL + 10,
  ];
}
export function figure() {
  const scene = new Scene(
    it`Due paesaggi affiancati, fatti di colonne di altezza diversa; su ciascuno una specie sta su una cima, e due frecce indicano che ogni passo dell’una sposta il terreno dell’altra`,
  );
  const wide = SIDE * STEP;
  scene.box([-14, -14, -8], [wide + 26, wide + 26, 8], 'board');
  scene.box([APART - 14, -14, -8], [wide + 26, wide + 26, 8], 'board');
  const first = land(scene, [0, 0], 0, 'blue');
  const second = land(scene, [APART, 0], 2, 'amber');
  scene.above(() => {
    for (const [place, colour] of [
      [first, 'blue'],
      [second, 'amber'],
    ])
      scene.ball(place, 9, colour);
    // Two arcs, one for each direction.
    const arc = (from, to, lift) =>
      Array.from({ length: 25 }, (_, i) => {
        const share = i / 24;
        const [x, y, z] = mixPoint(from, to, share);
        return [x, y, z + lift * 4 * share * (1 - share)];
      });
    scene.wire(arc(first, second, 74), 'curve blue');
    scene.wire(arc(second, first, 44), 'curve amber');
  });
  scene.plate(first, [-70, -66], it`chi scrive le schede`, 'blue');
  scene.plate(second, [60, -60], it`chi le esamina`, 'amber');
  return { scene };
}
