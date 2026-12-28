// The salt of the sea against time: with nothing that takes it away, with a slow and steady way out, and with gulfs that
// close and dry up now and then.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { along, inTurn, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const REFILL = 80; // millions of years in which the rivers bring as much salt as the sea contains
export const LIMIT = 6 / 3.4; // the salt that few living things can bear, against that of today
const TIME = 600;
/** The salt after some millions of years, one being that of today: gulfs close on average every `every` of them. */
export function gulfs({ every, time = TIME, seed = 3 }) {
  const chance = generator(seed);
  const course = [[0, 1]];
  let salt = 1;
  for (let t = 1; t <= time; t += 1) {
    salt += 1 / REFILL;
    if (chance.share() < 1 / every) salt *= 1 - every / REFILL;
    course.push([t, salt]);
  }
  return course;
}
/** How much the salt strays from its mean, as a share of it. */
export function spread({ every, time = 200_000, seed = 5 }) {
  const list = gulfs({ every, time, seed }).map(([, salt]) => salt);
  const mean = list.reduce((a, b) => a + b, 0) / list.length;
  return Math.sqrt(list.reduce((sum, salt) => sum + (salt - mean) ** 2, 0) / list.length) / mean;
}
export const COURSE = gulfs({ every: 20 });

export function figure() {
  const scene = new Sheet(
    it`Il sale del mare in seicento milioni di anni, uno è quello di oggi: senza uscita oltrepassa in poco tempo il limite che i viventi sopportano, con un’uscita costante si ferma, con golfi che si prosciugano di tanto in tanto sale e scende`,
  );
  const at = plot(
    scene,
    { x: [0, TIME, it`milioni di anni`], y: [0, 2.4, it`sale, uno è quello di oggi`] },
    {
      x: [0, 150, 300, 450, 600].map(v => [v, whole(v)]),
      y: [0, 0.5, 1, 1.5, 2].map(v => [v, number(v, 1)]),
    },
  );
  scene.wire([at([0, LIMIT]), at([TIME, LIMIT])], 'track dashed');
  scene.text(at([TIME, LIMIT + 0.06]), it`sei per cento`, 'end quiet');
  const lines = [
    scene.wire([at([0, 0]), at([2.4 * REFILL, 2.4])], 'curve red'),
    scene.wire(along(0, TIME, t => 1 - Math.exp(-t / REFILL)).map(at), 'curve blue'),
    scene.wire(COURSE.map(at), 'curve amber'),
  ];
  scene.key(
    [0, 330],
    [
      ['red', it`nessuna uscita`],
      ['blue', it`un’uscita costante`],
      ['amber', it`golfi che si prosciugano`],
    ],
  );
  const steps = [
    it`I fiumi portano in ${whole(REFILL)} milioni di anni tutto il sale che il mare contiene. Se nulla lo togliesse il limite sarebbe raggiunto in ${whole(LIMIT * REFILL)}.`,
    it`Se ogni anno ne esce una frazione fissa il sale cresce fino a un livello, e vi resta. È il lago del capitolo 1, con il sale al posto dell’acqua.`,
    it`Il sale lascia davvero il mare quando un golfo si chiude e si prosciuga. Sono avvenimenti rari, e il livello oscilla intorno al valore medio senza che nulla ve lo richiami rapidamente.`,
  ];
  return { scene, steps, show: inTurn(lines) };
}
