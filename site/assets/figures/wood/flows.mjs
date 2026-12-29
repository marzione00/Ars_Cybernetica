// The slope above the pastures of Themis, with three lava flows of different ages side by side: lichens on the youngest,
// ferns on the second, a wood on the oldest.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { crust, fern, scatter, tree } from './plants.mjs';

const [TOP, FOOT] = [-150, 150]; // along the slope
const WIDE = 104; // of a flow
const height = y => 16 + 0.42 * (FOOT - y) + 0.0009 * (FOOT - y) ** 2;
/** The two edges of a flow, uneven, from the top to its front. */
const edge = (x, seed) =>
  Array.from({ length: 13 }, (_, i) => {
    const y = TOP + ((FOOT - TOP) * i) / 12;
    return [x + 5 * Math.sin(i * 1.7 + seed) + 3 * Math.sin(i * 0.9 + 2 * seed), y];
  });
const at = (thick, y) => height(y) + thick;

/** One flow: its left side and its front are not seen, its right side and its front edge are. */
function flow(scene, x, { thick, seed, colour = 'rock' }) {
  const [left, right] = [edge(x, seed), edge(x + WIDE, seed + 2)];
  const over = ([px, py]) => [px, py, at(thick, py)];
  const under = ([px, py]) => [px, py, height(py)];
  scene.tile([...right.map(over), ...[...right].reverse().map(under)], 'rock');
  const front = [left.at(-1), right.at(-1)];
  scene.tile([...front.map(over), ...[...front].reverse().map(under)], 'rock');
  return scene.tile([...left.map(over), ...[...right].reverse().map(over)], colour);
}
/** Points on a flow, away from its edges. */
const on = (x, thick, count, seed) =>
  scatter(count, seed, (u, v) => {
    const y = TOP + 14 + v * (FOOT - TOP - 28);
    return [x + 14 + u * (WIDE - 28), y, at(thick, y)];
  });

export function figure() {
  const scene = new Scene(
    it`Un pendio con tre colate di lava affiancate: licheni sulla più recente, felci sulla seconda, un bosco sulla più antica`,
  );
  // The ground of the slope, under everything.
  scene.tile(
    [
      [-178, TOP, height(TOP)],
      [204, TOP, height(TOP)],
      [204, FOOT + 26, 4],
      [-178, FOOT + 26, 4],
    ],
    'land',
  );
  const thick = 16;
  flow(scene, -158, { thick, seed: 1 });
  for (const point of on(-158, thick, 24, 4)) tree(scene, point, 54);
  flow(scene, -40, { thick, seed: 3 });
  for (const point of on(-40, thick, 24, 6)) fern(scene, point, 12);
  flow(scene, 78, { thick, seed: 5 });
  for (const point of on(78, thick, 30, 9)) crust(scene, point, 8);
  scene.plate([-106, 20, at(thick, 20) + 44], [-84, -70], it`duecento anni`, 'green');
  scene.plate([12, -60, at(thick, -60) + 8], [70, -70], it`novanta anni`, 'teal');
  scene.plate([140, 30, at(thick, 30)], [64, -40], it`trenta anni`, 'amber');
  return { scene };
}
