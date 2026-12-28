// The censuses of the United States and the curve that Pearl and Reed drew through the first thirteen of them.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { CENSUSES, pearl } from './model.mjs';

const KNOWN = 1910; // the last census that they could use
export const LIMIT = 2.9303009 / 0.014854;

export function figure() {
  const scene = new Sheet(
    it`Gli abitanti degli Stati Uniti nei censimenti dal 1790 al 2020, e la curva di Pearl e Reed che tende a ${whole(LIMIT)} milioni: i censimenti la seguono fino al 1950 e poi la oltrepassano`,
  );
  const at = plot(
    scene,
    { x: [1790, 2020, it`anno del censimento`], y: [0, 350, it`milioni di persone`], height: 280 },
    {
      x: [1790, 1830, 1870, 1910, 1950, 1990].map(v => [v, String(v)]),
      y: [0, 50, 100, 150, 200, 250, 300, 350].map(v => [v, whole(v)]),
    },
  );
  const roof = scene.wire([at([1790, LIMIT]), at([2020, LIMIT])], 'curve amber dashed');
  const curve = scene.wire(along(1790, 2020, pearl).map(at), 'curve red');
  const rings = CENSUSES.map(([year, people]) =>
    scene.ring(at([year, people]), 4.5, year > KNOWN ? 'blue' : 'teal'),
  );
  scene.key(
    [0, 352],
    [
      ['teal', it`censimenti usati per la curva`],
      ['blue', it`censimenti successivi`],
      ['red', it`la curva del 1920`],
      ['amber', it`il limite che essa prevede`],
    ],
  );
  const steps = [
    it`Tredici censimenti, dal 1790 al 1910. Pearl e Reed vi fecero passare una curva che cresce sempre più rapidamente e poi sempre più lentamente.`,
    it`La curva tende a ${whole(LIMIT)} milioni. I quattro censimenti seguenti se ne discostano di pochi punti su cento.`,
    it`Dal 1960 la distanza aumenta, e fra il 1960 e il 1970 il limite viene oltrepassato. La forma era quella giusta per un mondo che nel frattempo era cambiato.`,
  ];
  const show = (k, t) => {
    const last = [1790 + 120 * t, KNOWN + 40 * t, 1950 + 70 * t][k];
    rings.forEach((ring, i) => ring.fade(CENSUSES[i][0] <= last + 1e-6 ? 1 : 0));
    curve.fade(k ? 1 : 0).reveal(k === 1 ? t : 1);
    roof.fade(k ? 1 : 0);
  };
  return { scene, steps, show };
}
