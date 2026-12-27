// The strangers that nobody has discovered yet, after each of their arrivals: with detectors that are replaced, and with
// detectors that always stay the same.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { measured, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { NEVER } from './measured.mjs';

export function figure() {
  const scene = new Sheet(
    it`La quota di schede estranee mai scoperte: con rilevatori fissi resta al ventotto per cento, con rilevatori sostituiti scende sotto il tre dopo dieci arrivi`,
  );
  const at = plot(
    scene,
    {
      x: [0, 10, it`arrivi della stessa scheda`],
      y: [0, 0.4, it`quota di schede non ancora scoperte`],
    },
    {
      x: [1, 2, 4, 6, 8, 10].map(v => [v, String(v)]),
      y: [0, 0.1, 0.2, 0.3, 0.4].map(v => [v, percent(v, 0)]),
    },
  );
  for (const [list, colour] of [
    [NEVER.same, 'blue'],
    [NEVER.replaced, 'amber'],
  ])
    measured(
      scene,
      list.map((share, i) => at([i + 1, share])),
      colour,
    );
  scene.key(
    [0, 330],
    [
      ['blue', it`rilevatori sempre uguali`],
      ['amber', it`rilevatori sostituiti dopo quattordici giorni in media`],
    ],
  );
  return { scene };
}
