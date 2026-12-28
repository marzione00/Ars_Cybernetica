// Goats and dogs in the plane of the two numbers, with the lines along which one of them does not change (Rosenzweig and
// MacArthur, 1963): where the grass is scarce the course comes to rest, where it abounds it turns around for ever.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { solve } from '../engine/solve.mjs';
import { DOGS, NEEDED, dione, sustained } from './model.mjs';

const [POOR, RICH] = [250, 400];
const START = [303, 2];
const course = room => solve(dione(room), START, { time: 90, steps: 900 }).map(({ x }) => x);
export const top = room => (room - DOGS.half) / 2;

export function figure() {
  const scene = new Sheet(
    it`Capre e cani con erba per ${whole(POOR)} e per ${whole(RICH)} capre: nel primo caso la traiettoria si avvolge verso l’incrocio delle due linee, nel secondo descrive sempre lo stesso anello`,
  );
  const at = plot(
    scene,
    { x: [0, 400, it`capre`], y: [0, 20, it`cani`], height: 280 },
    {
      x: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
      y: [0, 5, 10, 15, 20].map(v => [v, whole(v)]),
    },
  );
  const humps = [POOR, RICH].map(room =>
    scene.wire(along(0, room, goats => sustained(goats, room)).map(at), 'curve teal'),
  );
  const dogs = scene.wire([at([NEEDED, 0]), at([NEEDED, 20])], 'curve red');
  const turns = [POOR, RICH].map(room => scene.wire(course(room).map(at), 'curve amber'));
  scene.key(
    [0, 352],
    [
      ['teal', it`le capre non variano`],
      ['red', it`i cani non variano`],
      ['amber', it`dal registro di Dione in poi`],
    ],
  );
  const steps = [
    it`Lungo la linea a gobba le capre nate sono quante quelle mangiate, con erba per ${whole(RICH)}. Sopra la linea le capre diminuiscono, sotto aumentano.`,
    it`Ai cani occorrono ${whole(NEEDED)} capre. A destra della linea verticale i cani aumentano, a sinistra diminuiscono. Dove le due linee si incrociano entrambi i numeri potrebbero restare fermi.`,
    it`Con erba per ${whole(POOR)} capre l’incrocio si trova a destra della cima, che cade a ${whole(top(POOR))}. La traiettoria vi si avvolge e si ferma.`,
    it`Con erba per ${whole(RICH)} la cima si sposta a ${whole(top(RICH))}, a destra dell’incrocio. L’equilibrio esiste ancora e respinge, e la traiettoria descrive un anello.`,
  ];
  const show = (k, t) => {
    humps[0].fade(k === 2 ? 1 : 0);
    humps[1].fade(k === 2 ? 0 : 1).reveal(k ? 1 : t);
    dogs.fade(k ? 1 : 0).reveal(k === 1 ? t : 1);
    turns.forEach((line, i) => line.fade(k === i + 2 ? 1 : 0).reveal(t));
  };
  return { scene, steps, show };
}
