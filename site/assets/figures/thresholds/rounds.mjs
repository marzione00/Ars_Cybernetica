// A thermostat with two valleys may never come to rest: the planet freezes and melts again, for ever.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { DOUBLING, absorbed, albedo, emitted } from './model.mjs';

const [LIGHT, BY, HEAT, DOUBLE] = [0.94, 0.002, 0.4, 0.5]; // DOUBLE: millions of years for a doubling
/** The temperature and the doublings of the carbon dioxide, for so many millions of years. */
export function rounds(volcanoes, millions = 100) {
  let [degrees, many] = [10, 0];
  const list = [];
  for (let i = 0; i <= millions / BY; i++) {
    const free = (0.7 - albedo(degrees)) / 0.4; // the land that no ice covers
    if (i % 50 === 0) list.push([i * BY, degrees, many]);
    const heat = absorbed(degrees, LIGHT) + DOUBLING * many - emitted(degrees);
    many += (BY * (volcanoes - free * Math.exp((degrees - 15) / 13.7))) / DOUBLE;
    // The temperature is so much quicker than the rocks that small steps towards its balance are enough.
    degrees += BY * HEAT * heat * 10;
  }
  return list;
}
export const LEVELS = [1, 0.3];

export function figure() {
  const scene = new Sheet(
    it`La temperatura per cento milioni di anni con un Sole più debole: con vulcani come quelli di oggi si assesta a quindici gradi, con vulcani poco attivi oscilla fra meno quarantotto e più ventuno in cicli di decine di milioni di anni`,
  );
  const at = plot(
    scene,
    { x: [0, 100, it`milioni di anni`], y: [-50, 30, it`temperatura, in gradi`] },
    {
      x: [0, 20, 40, 60, 80, 100].map(v => [v, whole(v)]),
      y: [-40, -20, 0, 20].map(v => [v, whole(v)]),
    },
  );
  const lines = LEVELS.map((volcanoes, i) =>
    scene.wire(
      rounds(volcanoes).map(([t, degrees]) => at([t, degrees])),
      `curve ${['amber', 'blue'][i]}`,
    ),
  );
  scene.key(
    [0, 330],
    [
      ['amber', it`vulcani come oggi`],
      ['blue', it`vulcani poco attivi`],
    ],
  );
  const steps = [
    it`Settecento milioni di anni fa il Sole dava il sei per cento di luce in meno. Con vulcani come quelli di oggi il termostato delle rocce trova un equilibrio temperato.`,
    it`Con vulcani tre volte più deboli l’equilibrio cadrebbe a una temperatura che il ghiaccio rende impossibile. La Terra gela, accumula gas, si scioglie, lo consuma e gela di nuovo. Il termostato funziona, e la conduce ogni volta alla soglia.`,
  ];
  const show = (k, t) => {
    lines[0].reveal(k ? 1 : t).fade(k ? 0.45 : 1);
    lines[1].fade(k ? 1 : 0).reveal(k ? t : 0);
  };
  return { scene, steps, show };
}
