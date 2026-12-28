// What an islet gains in a year and what is taken from it: a fixed number, or a part of those present.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { PART, QUOTA, ROOM, balances, gain } from './model.mjs';

const [LOW, HIGH] = balances();
const AFTER = HIGH / 2; // a winter that kills half of the goats

export function figure() {
  const scene = new Sheet(
    it`Capre guadagnate in un anno secondo quante ne vivono sull’isolotto, al massimo ${whole(gain(ROOM / 2))}; una quota fissa di ${whole(QUOTA)} incrocia la curva in due punti, una quota proporzionale in uno solo`,
  );
  const at = plot(
    scene,
    { x: [0, ROOM, it`capre sull’isolotto`], y: [0, 50, it`capre in un anno`] },
    {
      x: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
      y: [0, 10, 20, 30, 40, 50].map(v => [v, whole(v)]),
    },
  );
  const curve = scene.wire(along(0, ROOM, gain).map(at), 'curve green');
  const fixed = scene.wire([at([0, QUOTA]), at([ROOM, QUOTA])], 'curve red');
  const part = scene.wire([at([0, 0]), at([50 / PART, 50])], 'curve blue');
  const spot = scene.ring(at([0, 0]), 8, 'amber lit');
  scene.key(
    [0, 330],
    [
      ['green', it`guadagno annuo`],
      ['red', it`prelievo fisso, ${whole(QUOTA)} l’anno`],
      ['blue', it`prelievo proporzionale, un quinto`],
      ['amber', it`le capre presenti`],
    ],
  );
  const steps = [
    it`Il guadagno è nullo quando non c’è nessuna capra e quando il pascolo è pieno. È massimo a metà strada, ${whole(gain(ROOM / 2))} capre l’anno con ${whole(ROOM / 2)} presenti.`,
    it`Un prelievo fisso di ${whole(QUOTA)} incrocia la curva in due punti. A ${whole(HIGH)} capre l’equilibrio si ristabilisce da solo. Sotto le ${whole(LOW)} il prelievo supera le nascite.`,
    it`Un inverno ne uccide la metà, e ne restano ${whole(AFTER)}. La quota è rimasta la stessa, e l’isolotto si svuota.`,
    it`Un prelievo proporzionale, una capra su cinque, incrocia la curva in un punto solo. Con poche capre diminuisce, e il numero ritorna a ${whole(ROOM / 2)}.`,
  ];
  const COURSES = [
    [20, ROOM / 2],
    [ROOM, HIGH],
    [AFTER, 0],
    [AFTER, ROOM / 2],
  ];
  const show = (k, t) => {
    curve.reveal(k ? 1 : t);
    fixed.fade([0, 1, 1, 0.3][k]);
    part.fade(k === 3 ? 1 : 0);
    const goats = mix(...COURSES[k], t);
    const [x, y] = at([goats, k ? 0 : gain(goats)]);
    const [x0, y0] = at([0, 0]);
    spot.shift([x - x0, y - y0]);
  };
  return { scene, steps, show };
}
