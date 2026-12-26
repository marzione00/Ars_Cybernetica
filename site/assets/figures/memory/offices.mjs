// The deck of the Amphitrite with its four offices, each with the detectors on trial, on duty and kept as memory, as they
// stand on a day of service.
import { it } from '../../common/i18n.mjs';
import { DUTY, MEMORY, TRIAL } from '../../system/office.mjs';
import { Scene } from '../engine/scene.mjs';
import { hull } from '../hull.mjs';
import { board } from './watch.mjs';

const [SIDE, STEP, COLUMNS, ROWS] = [11, 15, 5, 4];
const CORNERS = [
  [52, 16],
  [160, 78],
  [264, 16],
  [366, 66],
];
const LOOK = { [TRIAL]: ['', 5], [DUTY]: ['teal', 14], [MEMORY]: ['amber', 34] };

export function figure() {
  const scene = new Scene(
    it`Il ponte dell’Anfitrite con quattro uffici di sanità: in ciascuno alcuni rilevatori sono in prova, altri in servizio, pochi sono conservati come memoria`,
  );
  hull(scene);
  const day = board({ places: COLUMNS * ROWS * CORNERS.length, days: 90 }).states.at(-1);
  const seen = {};
  const order = CORNERS.map((corner, office) => ({ corner, office })).sort(
    (a, b) => a.corner[0] + a.corner[1] - b.corner[0] - b.corner[1],
  );
  for (const { corner, office } of order) {
    const [x0, y0] = corner;
    scene.box([x0 - 6, y0 - 6, 0], [COLUMNS * STEP + 8, ROWS * STEP + 8, 3], 'board');
    for (let i = 0; i < COLUMNS * ROWS; i++) {
      const state = day[office * COLUMNS * ROWS + i];
      const [colour, height] = LOOK[state];
      const [x, y] = [x0 + (i % COLUMNS) * STEP, y0 + Math.floor(i / COLUMNS) * STEP];
      scene.box([x, y, 3], [SIDE, SIDE, height], colour);
      (seen[state] ??= []).push([x + SIDE / 2, y + SIDE / 2, 3 + height]);
    }
  }
  scene.plate(seen[TRIAL][0], [-70, -52], it`in prova`);
  scene.plate(seen[DUTY].at(-1), [44, 120], it`in servizio`, 'teal');
  scene.plate(seen[MEMORY][0], [96, -84], it`memoria`, 'amber');
  return { scene };
}
