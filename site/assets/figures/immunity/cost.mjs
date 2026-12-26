// How many candidates it takes to have 46 detectors, when self grows: the formula of 1994 with the exact probability.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { matchProbability } from '../../system/strings.mjs';
import { Sheet } from '../engine/sheet.mjs';

const WANTED = 46;
const SIZES = [8, 16, 32, 64, 128];
export const candidates = size => WANTED / (1 - matchProbability(32, 8)) ** size;

export function figure() {
  const scene = new Sheet(
    it`Candidati necessari per ottenere 46 rilevatori, con un proprio di 8, 16, 32, 64 e 128 stringhe, su una scala logaritmica`,
  );
  const [x, y, w, unit] = [90, 250, 96, 52];
  const height = value => Math.log10(value) * unit;
  for (let power = 0; power < 5; power++) {
    scene.wire(
      [
        [x - 6, y - power * unit],
        [x + SIZES.length * w, y - power * unit],
      ],
      power ? 'etch' : 'axis',
    );
    scene.text([x - 14, y - power * unit + 5], whole(10 ** power), 'end quiet');
  }
  SIZES.forEach((size, i) => {
    const [value, left] = [candidates(size), x + i * w + 16];
    const kept = scene.cell([left, y - height(WANTED)], [62, height(WANTED)], '', 'blue');
    const lost = scene.cell([left, y - height(value)], [62, height(value) - height(WANTED)], '', 'amber');
    kept.fade(1);
    lost.fade(1);
    scene.text([left + 31, y - height(value) - 9], whole(Math.round(value)));
    scene.text([left + 31, y + 21], whole(size), 'quiet');
  });
  scene.text([x + (SIZES.length * w) / 2, y + 44], it`stringhe del proprio`, 'quiet');
  scene.key(
    [x, y + 62],
    [
      ['blue', it`rilevatori conservati`],
      ['amber', it`candidati eliminati`],
    ],
  );
  return { scene };
}
