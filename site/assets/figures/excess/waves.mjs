// The loss expected from an update against the time over which it is given out: too fast and a defect reaches everybody,
// too slow and the machines wait without protection.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BEST, byDefect, byWaiting } from './model.mjs';

export function figure() {
  const scene = new Sheet(
    it`La perdita per un aggiornamento difettoso diminuisce con la durata della distribuzione, quella per l’attesa aumenta; la somma è minima a cinque giorni, dove le due sono uguali`,
  );
  const [days, top] = [15, 3];
  const at = plot(
    scene,
    { x: [0, days, it`giorni di distribuzione`], y: [0, top, it`macchine perdute, in media`] },
    {
      x: [0, 5, 10, 15].map(v => [v, whole(v)]),
      y: [0, 1, 2, 3].map(v => [v, whole(v)]),
    },
  );
  const from = 0.72;
  scene.wire(along(from, days, byDefect).map(at), 'curve red');
  scene.wire(along(0, days, byWaiting).map(at), 'curve blue');
  const total = W => byDefect(W) + byWaiting(W);
  scene.wire(along(from, days, total).map(at), 'curve amber');
  scene.ring(at([BEST, total(BEST)]), 7, 'amber lit');
  scene.text(at([BEST, total(BEST) + 0.3]), it`${whole(BEST)} giorni, ${number(total(BEST), 1)} macchine`);
  scene.key(
    [0, 330],
    [
      ['red', it`per un difetto dell’aggiornamento`],
      ['blue', it`per l’attesa di chi non l’ha ancora ricevuto`],
      ['amber', it`in tutto`],
    ],
  );
  return { scene };
}
