// The share of an archipelago that remains inhabited against the share that has been lost (Levins, 1969; Lande, 1987),
// with a hundred islets followed one by one.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { archipelago, inhabited } from '../../system/populations.mjs';
import { generator } from '../../system/random.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const [REACH, EMPTIES] = [0.3, 0.1]; // a year
/** The share of the islets that remains inhabited, by the calculation. */
export const left = lost => Math.max(0, 1 - lost - EMPTIES / REACH);
export const END = 1 - EMPTIES / REACH;
const LOST = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
/** The same share, with a hundred islets and chance: the mean of some archipelagos. */
export function counted(lost, times = 6) {
  const random = generator(11);
  const one = () => inhabited(archipelago({ n: 100, reach: REACH, empties: EMPTIES, lost }, random));
  return Array.from({ length: times }, one).reduce((a, b) => a + b) / times;
}

export function figure() {
  const scene = new Sheet(
    it`Quota di isolotti abitati secondo la quota di isolotti perduti: diminuisce lungo una retta e si annulla quando ne sono perduti due su tre, benché il terzo rimasto sia intatto`,
  );
  const at = plot(
    scene,
    { x: [0, 1, it`isolotti perduti`], y: [0, 1, it`isolotti abitati`] },
    {
      x: [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => [v, percent(v)]),
      y: [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => [v, percent(v)]),
    },
  );
  const good = scene.tile([at([0, 0]), at([1, 0]), at([0, 1])], 'teal');
  const line = scene.wire([at([0, left(0)]), at([END, 0]), at([1, 0])], 'curve green');
  const rings = LOST.map(lost => scene.ring(at([lost, counted(lost)]), 5, 'amber'));
  scene.key(
    [0, 330],
    [
      ['teal', it`isolotti che si potrebbero abitare`],
      ['green', it`abitati, secondo il calcolo`],
      ['amber', it`cento isolotti seguiti uno per uno`],
    ],
  );
  const steps = [
    it`Senza perdite sono abitati due isolotti su tre. Quello vuoto non è inutile: fra qualche anno sarà abitato, e un altro sarà vuoto.`,
    it`Per ogni isolotto perduto se ne perde uno abitato, e quelli vuoti rimangono gli stessi, un terzo del totale. A due terzi di perdite la specie scompare da tutti, compresi quelli rimasti intatti.`,
    it`Con cento isolotti veri e il caso che decide, la fine arriva prima di quanto dica il calcolo.`,
  ];
  const show = (k, t) => {
    good.fade(0.35);
    line.reveal(k ? 1 : 0.02).fade(1);
    if (k === 1) line.reveal(t);
    rings.forEach((ring, i) => ring.fade(k === 2 ? (t * LOST.length > i ? 1 : 0) : !k && !i ? 1 : 0));
  };
  return { scene, steps, show };
}
