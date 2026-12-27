// The same form three times: a card on board, a garden, a planet.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { DOWN as FADING, UP as BRIGHTENING } from '../daisies/memory.mjs';
import { ALL, CURE, PREVENT, levels } from '../excess/model.mjs';
import { DOWN, UP } from './return.mjs';

const [WIDE, HIGH, STEP] = [170, 150, 200];

/** A small plane beside the others: it gives the way from a point to its place. */
function plane(scene, column, [x0, x1], [y0, y1], names) {
  const left = column * STEP;
  const at = ([x, y]) => [left + ((x - x0) / (x1 - x0)) * WIDE, HIGH - ((y - y0) / (y1 - y0)) * HIGH];
  scene.wire(
    [
      [left, 0],
      [left, HIGH],
      [left + WIDE, HIGH],
    ],
    'axis',
  );
  scene.text([left + WIDE / 2, -16], names[0]);
  scene.text([left + WIDE / 2, HIGH + 24], names[1], 'quiet');
  return at;
}

export function figure() {
  const scene = new Sheet(
    it`Tre grafici affiancati della stessa forma: le macchine colpite secondo l’impegno della squadra, la temperatura della serra delle margherite secondo la luce della stella, la temperatura della Terra secondo la luce del Sole; in ciascuno l’andata e il ritorno seguono due vie`,
  );
  const cards = plane(
    scene,
    0,
    [0, CURE * 1.35],
    [0, ALL],
    [it`schede sull’isola`, it`impegno della squadra`],
  );
  const many = 60;
  const grid = Array.from({ length: many + 1 }, (_, i) => (CURE * 1.35 * i) / many);
  const high = p => (p >= CURE ? 0 : Math.max(0, ...levels(p)));
  const garden = plane(scene, 1, [0.6, 1.7], [-10, 70], [it`margherite`, it`luce della stella`]);
  const earth = plane(scene, 2, [0.8, 1.3], [-60, 40], [it`Terra`, it`luce del Sole`]);
  const pairs = [
    [grid.map(p => cards([p, high(p)])), grid.toReversed().map(p => cards([p, p > PREVENT ? 0 : high(p)]))],
    [BRIGHTENING, FADING].map(list => list.map(({ light, degrees }) => garden([light, degrees]))),
    [DOWN, UP].map(list => list.map(earth)),
  ].map(pair => pair.map((points, i) => scene.wire(points, `curve ${i ? 'amber' : 'blue'}`)));
  scene.key(
    [0, HIGH + 48],
    [
      ['blue', it`andata`],
      ['amber', it`ritorno`],
    ],
  );
  const steps = [
    it`Nel capitolo 7 le schede dannose, una volta diffuse, richiedevano per essere eliminate un impegno molto maggiore di quello che le avrebbe tenute lontane.`,
    it`Nel capitolo 11 i fiori resistevano a una stella più forte di quella sotto la quale sarebbero potuti rinascere.`,
    it`La Terra si comporta allo stesso modo. In tutti e tre i casi un anello che aggrava è compreso fra due che correggono, e la storia decide fra due stati possibili.`,
  ];
  const show = (k, t) =>
    pairs.forEach((pair, i) =>
      pair.forEach((line, way) =>
        line.fade(i <= k ? 1 : 0).reveal(i === k ? Math.min(1, Math.max(0, 2 * t - way)) : 1),
      ),
    );
  return { scene, steps, show };
}
