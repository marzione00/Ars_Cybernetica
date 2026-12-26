// The three greenhouses of the Amphitrite, sealed for the storm, with the plants inside.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { hull } from '../hull.mjs';

const [W, D, H, TOP] = [92, 74, 34, 56];
const PLACES = [
  [58, 42],
  [180, 42],
  [302, 42],
];

/** A house of glass: a box of lines with a roof of two slopes. */
function house(scene, [x, y], colour) {
  const foot = [
    [x, y],
    [x + W, y],
    [x + W, y + D],
    [x, y + D],
  ];
  const ridge = [
    [x, y + D / 2, TOP],
    [x + W, y + D / 2, TOP],
  ];
  const wire = (points, name = `curve ${colour}`) => scene.wire(points, name);
  wire([...foot, foot[0]].map(([a, b]) => [a, b, 0]));
  wire([...foot, foot[0]].map(([a, b]) => [a, b, H]));
  for (const [a, b] of foot)
    wire([
      [a, b, 0],
      [a, b, H],
    ]);
  wire(ridge);
  wire([[x, y, H], ridge[0], [x, y + D, H]]);
  wire([[x + W, y, H], ridge[1], [x + W, y + D, H]]);
}

export function figure() {
  const scene = new Scene(
    it`Tre serre di vetro sul ponte dell’Anfitrite, chiuse per la tempesta, con le piante all’interno e un sigillo su ciascuna porta`,
  );
  hull(scene);
  PLACES.forEach(([x, y], i) => {
    for (let k = 0; k < 6; k++) {
      const [px, py] = [x + 16 + (k % 3) * 28, y + 20 + Math.floor(k / 3) * 34];
      scene.wire(
        [
          [px, py, 0],
          [px, py, 14],
        ],
        'track',
      );
      scene.ball([px, py, 18], 7, (k + i) % 3 ? 'blue' : 'teal');
    }
    house(scene, [x, y], '');
    scene.box([x + W / 2 - 8, y + D, 0], [16, 2, 24], 'amber');
  });
  scene.plate([PLACES[0][0] + W / 2, PLACES[0][1] + D / 2, TOP], [-50, -54], it`serra`, 'blue');
  scene.plate([PLACES[2][0] + W / 2, PLACES[2][1] + D, 24], [84, 60], it`porta sigillata`, 'amber');
  return { scene };
}
