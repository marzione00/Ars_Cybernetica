// The same planet with a star that brightens and with one that fades: between two lights it depends on the past.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { bare, sweep } from './model.mjs';
import { LIGHTS } from './star.mjs';

const DEAD = 0.05; // of the ground
const covered = ({ state }) => state[0] + state[1] > DEAD;
export const UP = sweep(LIGHTS);
export const DOWN = sweep([...LIGHTS].reverse(), {}, UP.at(-1).state);
/** The last light at which the daisies survive while it grows, and the first at which they return while it fades. */
export const ENDS = { last: UP.findLast(covered).light, back: DOWN.find(covered).light };

export function figure() {
  const scene = new Sheet(
    it`La temperatura del pianeta con i fiori, mentre la stella si accende e mentre si spegne: i fiori scomparsi a una luce di un virgola sei ritornano soltanto quando essa è scesa a un virgola due`,
  );
  const at = plot(
    scene,
    { x: [0.6, 1.7, it`luce della stella`], y: [-10, 70, it`temperatura del pianeta, in gradi`] },
    {
      x: [0.6, 0.8, 1, 1.2, 1.4, 1.6].map(v => [v, number(v, 1)]),
      y: [-10, 0, 20, 40, 60].map(v => [v, whole(v)]),
    },
  );
  scene.wire(along(0.6, 1.7, bare).map(at), 'track dashed');
  const draw = (list, hue) =>
    scene.wire(
      list.map(({ light, degrees }) => at([light, degrees])),
      `curve ${hue}`,
    );
  const [up, down] = [draw(UP, 'blue'), draw(DOWN, 'amber')];
  scene.key(
    [0, 330],
    [
      ['blue', it`la stella si accende`],
      ['amber', it`la stella si spegne`],
    ],
  );
  const steps = [
    it`Mentre la stella si accende i fiori resistono fino a una luce di ${number(ENDS.last, 2)}, poi scompaiono in un tempo breve.`,
    it`Se la luce ritorna indietro non ricompaiono allo stesso punto. Devono attendere che scenda a ${number(ENDS.back, 2)}. Fra i due valori il pianeta può essere fiorito oppure deserto, e decide la sua storia.`,
  ];
  const show = (k, t) => {
    up.reveal(k ? 1 : t).fade(k ? 0.5 : 1);
    down.fade(k ? 1 : 0).reveal(k ? t : 0);
  };
  return { scene, steps, show };
}
