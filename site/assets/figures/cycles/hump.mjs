// When the work of the living depends on the temperature, the thermostat may have more than one place where it stops.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { DOUBLING, NOW, weathering } from './model.mjs';

const WORK = 9; // how much the plants add at their best temperature
export const PLANTS = { best: 22, reach: 18 };
/** The help of the plants: one without them, ten at their best temperature. */
export const help = warmth => 1 + WORK * Math.max(0, 1 - ((warmth - PLANTS.best) / PLANTS.reach) ** 2);
export const consumed = warmth =>
  (weathering(warmth, 2 ** ((warmth - NOW) / DOUBLING)) * help(warmth)) / help(NOW);
/** The temperatures at which the rocks consume a given quantity, with the sign of the slope there. */
export function meetings(volcanoes) {
  const list = [];
  for (let warmth = 0; warmth < 60; warmth += 0.01) {
    const [a, b] = [consumed(warmth) - volcanoes, consumed(warmth + 0.01) - volcanoes];
    if (a < 0 !== b < 0) list.push({ warmth, stable: b > a });
  }
  return list;
}
export const STRONG = 6;

export function figure() {
  const scene = new Sheet(
    it`Il consumo delle rocce con l’aiuto delle piante: sale fino a trentaquattro gradi, scende bruscamente quando fa troppo caldo per loro, e riprende a salire più tardi; una linea orizzontale alta lo incontra tre volte`,
  );
  const at = plot(
    scene,
    {
      x: [0, 50, it`temperatura della Terra, in gradi`],
      y: [0, 14, it`carbonio per anno, uno è il valore attuale`],
    },
    { x: [0, 10, 20, 30, 40, 50].map(v => [v, whole(v)]), y: [0, 4, 8, 12].map(v => [v, whole(v)]) },
  );
  const line = scene.wire(
    along(0, 50, consumed, 200)
      .filter(([, y]) => y <= 14)
      .map(at),
    'curve blue',
  );
  const levels = [1, STRONG].map(v => scene.wire([at([0, v]), at([50, v])], 'curve red'));
  const all = meetings(STRONG);
  const marks = all.map(({ warmth, stable }) =>
    scene.ring(at([warmth, STRONG]), 9, stable ? 'amber lit' : ''),
  );
  const now = scene.ring(at([NOW, 1]), 9, 'amber lit');
  const steps = [
    it`Le piante lavorano meglio intorno ai ventidue gradi. Sotto quella temperatura ogni riscaldamento le favorisce, e il termostato diventa più energico.`,
    it`Sopra accade il contrario. Un riscaldamento le danneggia, le rocce consumano meno e la Terra si scalda ancora.`,
    it`Con vulcani sei volte più attivi gli incontri sono ${whole(all.length)}. A ${number(all[0].warmth, 0)} gradi la Terra è verde, a ${number(all.at(-1).warmth, 0)} è quasi nuda. Quello di mezzo è instabile, e separa i due destini.`,
  ];
  const show = (k, t) => {
    line.reveal(k === 0 ? 0.45 * t : k === 1 ? 0.45 + 0.55 * t : 1);
    levels[0].fade(k === 2 ? 0.4 : 1);
    now.fade(k === 2 ? 0.4 : 1);
    levels[1].fade(k === 2 ? t : 0);
    marks.forEach(mark => mark.fade(k === 2 ? t : 0));
  };
  return { scene, steps, show };
}
