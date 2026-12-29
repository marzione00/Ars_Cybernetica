// What was left of Krakatoa after the eruption of August 1883, visited in the years that followed: bare ash, then a film
// of algae with some ferns, then grass, then a wood.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { crust, fern, grass, scatter, tree } from './plants.mjs';

const BASE = 168; // radius of the island at the sea
const PEAK = 150;
/** Half of a cone: the other half has fallen into the sea, and the cliff that it left looks away from the reader. */
const slope = (share, angle) => [
  BASE * share * Math.cos(angle),
  BASE * share * Math.sin(angle),
  PEAK * (1 - share) ** 1.25,
];
const FAN = Array.from({ length: 13 }, (_, i) => -Math.PI / 2 + (Math.PI * i) / 12);
const RINGS = [0.04, 0.3, 0.55, 0.78, 1];

/** A part of the coast, at some distance from it, between two angles. */
const coast = (share, from, to) =>
  Array.from({ length: 25 }, (_, i) => {
    const angle = from + ((to - from) * i) / 24;
    return [BASE * share * Math.cos(angle), BASE * share * Math.sin(angle), 0];
  });
function island(scene) {
  scene.wire(coast(1.14, FAN[0], FAN.at(-1)), 'axis');
  scene.wire(coast(1, FAN.at(-1), FAN.at(-1) + Math.PI), 'curve red dashed'); // what has fallen
  for (let ring = 1; ring < RINGS.length; ring++)
    for (let k = 1; k < FAN.length; k++)
      scene.tile(
        [
          slope(RINGS[ring - 1], FAN[k - 1]),
          slope(RINGS[ring - 1], FAN[k]),
          slope(RINGS[ring], FAN[k]),
          slope(RINGS[ring], FAN[k - 1]),
        ],
        'land',
      );
  scene.plate([-BASE * 0.9, BASE * 0.44, 0], [-10, 40], it`la parte crollata`, 'red');
}
/** Points on the slope, farther from the peak than «least». */
const on = (count, seed, [least, most] = [0.22, 0.94]) =>
  scatter(count, seed, (u, v) =>
    slope(least + (most - least) * Math.sqrt(v), FAN[0] + 0.12 + u * (Math.PI - 0.24)),
  );

export function figure() {
  const scene = new Scene(
    it`Ciò che rimase di Krakatoa dopo l’eruzione, un mezzo cono circondato dal mare: prima nudo, poi con una pellicola di alghe e qualche felce, poi coperto d’erba, infine di bosco`,
  );
  island(scene);
  const film = on(34, 5).map(point => crust(scene, point, 11, 'teal'));
  const ferns = on(15, 8, [0.3, 0.8]).map(point => fern(scene, point, 13));
  const meadow = on(46, 11).map(point => grass(scene, point, 13));
  const wood = on(40, 14, [0.2, 0.94]).map(point => tree(scene, point, 46));
  const year = scene.text([-BASE * 0.45, BASE * 0.45, 0], '', 'strong');
  scene.room([0, 0, PEAK + 34]); // for the trees near the peak
  const layers = [film, ferns, meadow, wood];
  const steps = [
    it`Nell’ottobre del 1883 e ancora nel maggio del 1884 i visitatori non videro alcuna pianta. La cenere era alta decine di metri.`,
    it`Nel giugno del 1886 una pellicola di microbi verdi e azzurri copriva la cenere, e vi crescevano undici specie di felci. Sulle spiagge erano arrivate dal mare alcune piante con fiori.`,
    it`Nel 1897 l’interno era una prateria di erbe alte, con una cinquantina di specie di piante.`,
    it`Verso il 1930 l’isola era coperta da un bosco giovane. Mezzo secolo più tardi era ancora povero di specie.`,
  ];
  const YEARS = ['1884', '1886', '1897', '1930'];
  // How much of each layer is seen at the end of each moment.
  const SEEN = [
    [0, 0, 0, 0],
    [1, 1, 0, 0],
    [0.35, 1, 1, 0],
    [0, 0.25, 0.3, 1],
  ];
  const show = (k, t) => {
    year.write(YEARS[k]);
    layers.forEach((layer, i) => {
      const [before, now] = [k ? SEEN[k - 1][i] : 0, SEEN[k][i]].map(share => share * layer.length);
      const count = before + (now - before) * t;
      layer.forEach((parts, j) => parts.forEach(part => part.fade((j * 7) % layer.length < count ? 1 : 0)));
    });
  };
  return { scene, steps, show };
}
