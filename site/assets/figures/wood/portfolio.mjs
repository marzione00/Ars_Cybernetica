// The yield of a meadow year after year, with one species, four and sixteen that respond to the years each in its own
// way: the sum varies the less, the more they are, while every one of them varies as before.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const YEARS = 40;
const SWING = 0.4; // the deviation of a species from one year to the next, with respect to its mean
const COUNTS = [1, 4, 16];
const random = generator(28);
const normal = () => Math.sqrt(-2 * Math.log(1 - random.share())) * Math.cos(2 * Math.PI * random.share());
/** Each species: its yield in each year, one on average. */
const SPECIES = Array.from({ length: 16 }, () =>
  Array.from({ length: YEARS + 1 }, () => Math.exp(SWING * normal() - SWING ** 2 / 2)),
);
const meadow = count =>
  Array.from({ length: YEARS + 1 }, (_, year) =>
    SPECIES.slice(0, count).reduce((sum, one) => sum + one[year] / count, 0),
  );
/** How much a list varies, with respect to its mean. */
const variation = list => {
  const mean = list.reduce((sum, v) => sum + v, 0) / list.length;
  return Math.sqrt(list.reduce((sum, v) => sum + (v - mean) ** 2, 0) / list.length) / mean;
};
export const TOTALS = COUNTS.map(meadow);
export const VARIATIONS = TOTALS.map(variation);

export function figure() {
  const scene = new Sheet(
    it`Il raccolto di un prato per quaranta anni con una, quattro e sedici specie: lo scostamento medio passa dal ${whole(100 * VARIATIONS[0])}% al ${whole(100 * VARIATIONS[1])}% e al ${whole(100 * VARIATIONS[2])}%`,
  );
  const at = plot(
    scene,
    { x: [0, YEARS, it`anni`], y: [0, 3, it`raccolto, in rapporto alla media`] },
    {
      x: [0, 10, 20, 30, 40].map(v => [v, whole(v)]),
      y: [0, 1, 2, 3].map(v => [v, number(v, 0)]),
    },
  );
  const places = list => list.map((value, year) => at([year, Math.min(3, value)]));
  const single = SPECIES.map(one => scene.wire(places(one), 'track'));
  const total = scene.wire(places(TOTALS[0]), 'curve teal');
  scene.key(
    [0, 330],
    [
      ['teal', it`tutto il prato`],
      ['', it`ciascuna specie`],
    ],
  );
  const steps = [
    it`Un prato con una specie sola segue le annate di quella. Lo scostamento medio dal raccolto ordinario è del ${whole(100 * VARIATIONS[0])}%.`,
    it`Con quattro specie, che risentono di siccità, geli e insetti ciascuna a modo proprio, lo scostamento del raccolto scende al ${whole(100 * VARIATIONS[1])}%.`,
    it`Con sedici scende al ${whole(100 * VARIATIONS[2])}%. Ogni specie varia quanto prima, e le annate cattive dell’una cadono spesso nelle buone di un’altra.`,
  ];
  const show = (k, t) => {
    const seen = Math.max(2, Math.round(t * YEARS) + 1);
    single.forEach((line, i) =>
      line
        .draw(places(SPECIES[i].slice(0, seen)))
        .reveal(1)
        .fade(k && i < COUNTS[k] ? 0.55 : 0),
    );
    total.draw(places(TOTALS[k].slice(0, seen))).reveal(1);
  };
  return { scene, steps, show };
}
