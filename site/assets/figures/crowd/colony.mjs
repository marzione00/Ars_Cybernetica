// What a colony of shearwaters gains or loses in a year: below a threshold the fewer they are, the faster they vanish.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { RESTS, colony } from './model.mjs';

const [THRESHOLD, FULL] = RESTS;

export function figure() {
  const scene = new Sheet(
    it`Coppie guadagnate o perdute in un anno da una colonia di berte: sotto ${whole(THRESHOLD)} coppie la colonia diminuisce, sopra aumenta fino a ${whole(FULL)}`,
  );
  const at = plot(
    scene,
    { x: [0, 1000, it`coppie nella colonia`], y: [-30, 30, it`coppie in più o in meno, in un anno`] },
    {
      x: [0, 200, 400, 600, 800, 1000].map(v => [v, whole(v)]),
      y: [-30, -20, -10, 0, 10, 20, 30].map(v => [v, whole(v)]),
    },
  );
  scene.wire([at([0, 0]), at([1000, 0])], 'axis');
  const curve = scene.wire(along(0, 1000, colony, 160).map(at), 'curve teal');
  const rests = [
    scene.ring(at([THRESHOLD, 0]), 7, 'red'),
    scene.ring(at([FULL, 0]), 7, 'green lit'),
    scene.ring(at([0, 0]), 7, 'green lit'),
  ];
  const spot = scene.ring(at([0, 0]), 8, 'amber lit');
  scene.key(
    [0, 330],
    [
      ['green', it`equilibri che richiamano`],
      ['red', it`la soglia`],
      ['amber', it`la colonia`],
    ],
  );
  const steps = [
    it`Con duecento coppie i gabbiani prendono pochi pulcini per nido. La colonia aumenta, e si ferma a ${whole(FULL)} perché manca il posto per altri nidi.`,
    it`Con cento coppie gli stessi gabbiani si dividono meno nidi, e ne svuotano di più. Quante meno sono le berte, tanto più rapidamente diminuiscono.`,
  ];
  const COURSES = [
    [200, FULL],
    [100, 0],
  ];
  const show = (k, t) => {
    curve.reveal(k ? 1 : Math.min(1, t * 1.4));
    rests.forEach(ring => ring.fade(1));
    const pairs = mix(...COURSES[k], t);
    const [x, y] = at([pairs, colony(pairs)]);
    const [x0, y0] = at([0, 0]);
    spot.shift([x - x0, y - y0]);
  };
  return { scene, steps, show };
}
