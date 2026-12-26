// What a longer trial gives and what it costs: the share of detectors that are not on duty, and the false alarms.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { steady } from './balance.mjs';
import { TRIALS } from './measured.mjs';

export function figure() {
  const scene = new Sheet(
    it`I falsi allarmi diminuiscono, da cinque al giorno a quasi nessuno, mentre la quota dei rilevatori in prova sale da un sesto alla metà`,
  );
  const at = plot(
    scene,
    { x: [0, 0.6, it`quota dei rilevatori in prova`], y: [0, 5.5, it`falsi allarmi al giorno`] },
    {
      x: [0, 0.2, 0.4, 0.6].map(v => [v, percent(v, 0)]),
      y: [0, 1, 2, 3, 4, 5].map(v => [v, number(v)]),
    },
  );
  const line = Array.from({ length: 14 }, (_, i) => steady({ trial: i + 1 }));
  scene.wire(
    line.map(({ trial, mistakes }) => at([trial, mistakes])),
    'curve blue',
  );
  for (const [days, trial, mistakes] of TRIALS) {
    const [x, y] = at([trial, mistakes]);
    scene.ring([x, y], 6, 'amber');
    scene.text([x + 10, y - 9], days === 1 ? it`1 giorno` : it`${days} giorni`, 'start quiet');
  }
  scene.key(
    [0, 330],
    [
      ['blue', it`previsione, da uno a quattordici giorni di prova`],
      ['amber', it`media delle simulazioni`],
    ],
  );
  return { scene };
}
