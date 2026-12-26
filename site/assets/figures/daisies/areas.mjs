// The ground that each daisy covers while the star grows brighter.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { sweep } from './model.mjs';
import { LIGHTS } from './star.mjs';

export function figure() {
  const scene = new Sheet(
    it`La quota di suolo coperta dalle margherite scure e da quelle bianche contro la luce della stella: le scure cominciano al settanta per cento e diminuiscono, le bianche crescono fino alla stessa quota, e la somma cambia poco`,
  );
  const at = plot(
    scene,
    { x: [0.6, 1.7, it`luce della stella`], y: [0, 1, it`quota del suolo`] },
    {
      x: [0.6, 0.8, 1, 1.2, 1.4, 1.6].map(v => [v, number(v, 1)]),
      y: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v)]),
    },
  );
  const course = sweep(LIGHTS);
  const upTo = pick => course.map(({ light, state }) => at([light, pick(state)]));
  const band = (low, high, colour) => scene.tile([...upTo(low), ...upTo(high).reverse()], colour);
  const dark = band(
    () => 0,
    ([, b]) => b,
    'teal',
  );
  const white = band(
    ([, b]) => b,
    ([w, b]) => w + b,
    'amber',
  );
  scene.key(
    [0, 330],
    [
      ['teal', it`margherite scure`],
      ['amber', it`margherite bianche`],
    ],
  );
  const steps = [
    it`Le margherite scure compaiono per prime. Sono le sole abbastanza calde da crescere sotto una stella debole.`,
    it`Al crescere della luce le bianche ne prendono il posto. Il suolo scoperto resta quasi invariato, un terzo circa, e cambia soltanto il colore di quello coperto.`,
  ];
  const show = (k, t) => {
    dark.fade(1);
    white.fade(k ? t : 0);
  };
  return { scene, steps, show };
}
