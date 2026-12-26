// The faulty file of 19 July 2024 was handed out for seventy-eight minutes. What share of the machines it would have
// reached, if the same file had been given out evenly over a longer time.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const MINUTES = 78;
const [WIDTH, HEIGHT, STEP] = [420, 26, 44];
export const reached = hours => Math.min(1, MINUTES / (60 * hours));

export function figure() {
  const scene = new Sheet(
    it`La quota di macchine raggiunte in settantotto minuti: tutte se la distribuzione dura un’ora, il ventidue per cento se ne dura sei, il cinque per cento in un giorno, meno dell’uno per cento in una settimana`,
  );
  const plans = [
    [1, it`un’ora`],
    [6, it`sei ore`],
    [24, it`un giorno`],
    [168, it`una settimana`],
  ];
  scene.text([-14, -12], it`distribuzione in`, 'end quiet');
  scene.text([0, -12], it`macchine raggiunte prima della correzione`, 'start quiet');
  plans.forEach(([hours, name], i) => {
    const y = i * STEP + 4;
    scene.cell([0, y], [WIDTH, HEIGHT], '', 'board');
    scene.cell([0, y], [WIDTH * reached(hours), HEIGHT], '', 'red');
    scene.text([-14, y + 18], name, 'end');
    scene.text([WIDTH + 14, y + 18], percent(reached(hours)), 'start');
  });
  return { scene };
}
