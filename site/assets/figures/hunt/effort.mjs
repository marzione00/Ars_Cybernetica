// The principle of Volterra: what takes a share of both prey and predators raises the mean of the first and lowers the
// mean of the second.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { SEA, means, sharks } from './model.mjs';

const MOST = 0.9; // of the fish, taken in a year
const [PEACE, WAR] = [0.5, 0.1];

export function figure() {
  const scene = new Sheet(
    it`Media delle prede e dei predatori secondo l’intensità della pesca: la prima aumenta, la seconda diminuisce fino ad annullarsi quando la pesca eguaglia la crescita delle prede`,
  );
  const at = plot(
    scene,
    { x: [0, 1, it`parte dei pesci pescata in un anno`], y: [0, 1.5, it`media, in unità del modello`] },
    {
      x: [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => [v, percent(v)]),
      y: [0, 0.5, 1, 1.5].map(v => [v, number(v, 1)]),
    },
  );
  const line = k => [0, 1].map(fishing => at([fishing, means(fishing)[k] * (k ? SEA.hunt : 1)]));
  const prey = scene.wire(line(0), 'curve teal');
  const predators = scene.wire(line(1), 'curve red');
  const mark = scene.wire([at([0, 0]), at([0, 1.5])], 'curve amber');
  const told = scene.text([330, 342], '', 'start strong');
  scene.key(
    [0, 330],
    [
      ['teal', it`prede`],
      ['red', it`predatori, moltiplicati per ${number(SEA.hunt, 1)}`],
      ['amber', it`l’intensità della pesca`],
    ],
  );
  const steps = [
    it`La pesca toglie una parte delle prede e una parte dei predatori. Per compensare la perdita ai predatori occorrono più prede, e la media delle prede aumenta.`,
    it`Con la metà dei pesci presa ogni anno i predatori sono il ${percent(sharks(PEACE))} del pescato.`,
    it`Con le barche in porto la pesca scende a un decimo, e i predatori diventano il ${percent(sharks(WAR))}. Il modello riproduce la direzione e la grandezza del cambiamento.`,
  ];
  const COURSES = [
    [0, MOST],
    [MOST, PEACE],
    [PEACE, WAR],
  ];
  const show = (k, t) => {
    const fishing = mix(...COURSES[k], t);
    for (const one of [prey, predators]) one.fade(1);
    mark.shift([at([fishing, 0])[0], 0]);
    told.write(it`predatori: ${percent(sharks(fishing))}`);
  };
  return { scene, steps, show };
}
