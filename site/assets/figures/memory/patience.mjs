// How many copies of a card pass in one day, for a card of the island and for a stranger, and what a threshold separates.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { mix } from '../engine/space.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { atLeast, poisson } from './balance.mjs';

const [OWN, STRANGER, MOST] = [0.5, 5, 12];
const BAR = 0.36; // width of a bar, in copies
const THRESHOLDS = [1, 3, 6];

/** A stranger comes in at least one copy: the others are counted by the law of Poisson. */
export const passes = {
  own: k => atLeast(k, OWN),
  stranger: k => atLeast(k - 1, STRANGER - 1),
};
export function figure() {
  const scene = new Sheet(
    it`Due distribuzioni del numero di copie in un giorno: le schede dell’isola ne hanno quasi sempre meno di tre, le estranee cinque in media; una soglia mobile le separa`,
  );
  const at = plot(
    scene,
    { x: [0, MOST + 1, it`copie in un giorno`], y: [0, 0.65, it`frequenza`] },
    {
      x: [0, 2, 4, 6, 8, 10, 12].map(v => [v + 0.5, String(v)]),
      y: [0, 0.2, 0.4, 0.6].map(v => [v, percent(v, 0)]),
    },
  );
  const bars = (share, shift, colour) =>
    Array.from({ length: MOST + 1 }, (_, k) => {
      const [x0, y0] = at([k + 0.5 + shift, share(k)]);
      const [x1, y1] = at([k + 0.5 + shift + BAR, 0]);
      return { k, part: scene.cell([x0, y0], [x1 - x0, y1 - y0], '', colour) };
    }).filter(({ k }) => share(k) > 1e-4);
  const all = [
    ...bars(k => poisson(k, OWN), -BAR, 'blue'),
    ...bars(k => (k ? poisson(k - 1, STRANGER - 1) : 0), 0, 'red'),
  ];
  const limit = scene.wire([at([0, 0]), at([0, 0.65])], 'track');
  scene.key(
    [0, 330],
    [
      ['blue', it`una scheda dell’isola`],
      ['red', it`una scheda estranea`],
    ],
  );
  const told = THRESHOLDS.map(k => [passes.own(k), passes.stranger(k)].map(v => percent(v)));
  const steps = [
    it`Se basta una copia, ogni estranea che un rilevatore riconosce viene segnalata. Una scheda dell’isola sfuggita alla prova viene segnalata nel ${told[0][0]} dei giorni.`,
    it`Con tre copie nello stesso giorno le schede dell’isola vengono segnalate nell’${told[1][0]} dei giorni, le estranee ancora nel ${told[1][1]} dei casi.`,
    it`Con sei copie i falsi allarmi scompaiono, e con essi più di metà delle scoperte: ne resta il ${told[2][1]}.`,
  ];
  const show = (k, t) => {
    const now = mix(k ? THRESHOLDS[k - 1] : 0, THRESHOLDS[k], t);
    limit.draw([at([now, 0]), at([now, 0.65])]);
    for (const { k: copies, part } of all) part.fade(copies >= THRESHOLDS[k] ? 1 : 0.35);
  };
  return { scene, steps, show };
}
