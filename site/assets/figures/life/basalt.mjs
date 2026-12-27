// The pavement of Themis: columns of basalt with six sides, as the lava leaves them when it cools, and on some of them a
// white stone. The cover of the chapter.
import { it } from '../../common/i18n.mjs';
import { svg } from '../../common/dom.mjs';
import { Scene } from '../engine/scene.mjs';
import { follow } from './patch.mjs';

const SIDE = 20; // of a hexagon
const [WIDE, HIGH] = [13, 12];
const LONG = 3;
const corner = ([x, y], i) => [
  x + SIDE * 0.94 * Math.cos((Math.PI * (2 * i + 1)) / 6),
  y + SIDE * 0.94 * Math.sin((Math.PI * (2 * i + 1)) / 6),
];
/** How high a column stands: a few steps, always the same ones. */
const height = (x, y) => 10 + 5 * ((x * 7 + y * 13 + x * y * 3) % 4);

export function figure() {
  const scene = new Scene(
    it`Un selciato di colonne di basalto a sei lati, di altezza un poco diversa; su trenta di esse, disposte a corona, è posata una pietra bianca`,
  );
  const stones = new Set(follow('hexagon', 'rose', { point: [30, 30], corner: [24, 24] })(LONG).map(String));
  const places = [];
  for (let y = 0; y < HIGH; y++) for (let x = 0; x < WIDE; x++) places.push([x, y]);
  // Those that are farther are drawn first.
  const spot = ([x, y]) => [SIDE * Math.sqrt(3) * (x + (y % 2) / 2), SIDE * 1.5 * y];
  places.sort((a, b) => spot(a)[0] + spot(a)[1] - spot(b)[0] - spot(b)[1]);
  for (const place of places) {
    const centre = spot(place);
    const z = height(...place);
    const at = (i, level) => [...corner(centre, i), level];
    const side = (name, i, j) => scene.face(name, [at(i, z), at(j, z), at(j, 0), at(i, 0)]);
    const stone = stones.has(String(place));
    scene.add(
      new scene.Part(scene, 'solid', [
        side('right', 5, 0),
        side('left', 1, 2),
        side('left', 0, 1),
        scene.face(
          'top',
          Array.from({ length: 6 }, (_, i) => at(i, z)),
        ),
      ]),
    );
    if (!stone) continue;
    const [cx, cy] = scene.at([...centre, z + 4]);
    scene.add(
      new scene.Part(scene, 'solid stone', [
        svg('ellipse', { class: 'left', cx, cy: cy + 3, rx: 9.5, ry: 6.5 }),
        svg('ellipse', { class: 'top', cx, cy, rx: 9.5, ry: 6 }),
      ]),
    );
  }
  return { scene };
}
