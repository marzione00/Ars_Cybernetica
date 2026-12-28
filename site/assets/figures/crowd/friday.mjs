// The inhabitants of the Earth and the formula that made them infinite on Friday 13 November 2026.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { DOOMSDAY, PEOPLE, doomsday } from './model.mjs';

const TOP = 20; // thousands of millions
const LEAVES = 2017.7; // the year in which the formula leaves the drawing
const WRITTEN = 1960;

export function figure() {
  const scene = new Sheet(
    it`Gli abitanti della Terra dal 1750 al 2026, e la curva di una formula del 1960 che li seguiva da vicino fino alla fine del secolo e poi sale senza limite`,
  );
  const at = plot(
    scene,
    { x: [1750, 2030, it`anno`], y: [0, TOP, it`miliardi di persone`], height: 290 },
    {
      x: [1750, 1800, 1850, 1900, 1950, 2000].map(v => [v, String(v)]),
      y: [0, 5, 10, 15, 20].map(v => [v, whole(v)]),
    },
  );
  const formula = scene.wire(along(1750, LEAVES, doomsday, 120).map(at), 'curve red');
  const day = scene.wire([at([DOOMSDAY, 0]), at([DOOMSDAY, TOP])], 'etch');
  const rings = PEOPLE.map(([year, people]) => scene.ring(at([year, people]), 4.5, 'teal'));
  scene.key(
    [0, 362],
    [
      ['teal', it`persone contate o stimate`],
      ['red', it`la formula del 1960`],
    ],
  );
  const steps = [
    it`Nel 1960 gli abitanti della Terra erano tre miliardi. La formula si adattava bene a tutto ciò che si sapeva del passato.`,
    it`Per altri trent’anni la previsione rimase vicina al vero: ${number(doomsday(1990), 1)} miliardi nel 1990, e ne furono contati ${number(5.33, 1)}.`,
    it`Poi le due strade si separano. Per il 2010 la formula ne dava ${number(doomsday(2010), 1)}, ed erano ${number(7.02, 1)}. La linea sottile è il 13 novembre 2026.`,
  ];
  const show = (k, t) => {
    const last = [WRITTEN, 1990, 2026][k];
    const first = [1750, WRITTEN, 1990][k];
    const year = first + (last - first) * t;
    formula.draw(along(1750, Math.max(1751, Math.min(LEAVES, year)), doomsday, 120).map(at));
    rings.forEach((ring, i) => ring.fade(PEOPLE[i][0] <= year + 1e-6 ? 1 : 0));
    day.fade(k === 2 ? 1 : 0.4);
  };
  return { scene, steps, show };
}
