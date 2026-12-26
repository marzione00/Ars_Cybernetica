// How long the rocks take: the carbon dioxide has been doubled at once, and then left alone.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { solve } from '../engine/solve.mjs';
import { NOW, SLOWNESS, degrees, rate } from './model.mjs';

export const COURSE = solve(rate(), [2], { time: 3, steps: 120 }).map(({ t, x }) => [t, degrees(x[0])]);
const HALF = COURSE.find(([, warmth]) => warmth - NOW < 1.5)[0];

export function figure() {
  const scene = new Sheet(
    it`La temperatura dopo un raddoppio improvviso dell’anidride carbonica: parte da diciotto gradi e ritorna a quindici in tre milioni di anni, con metà del cammino compiuto dopo settecentomila`,
  );
  const at = plot(
    scene,
    { x: [0, 3, it`milioni di anni`], y: [14.5, 18.5, it`temperatura, in gradi`] },
    { x: [0, 1, 2, 3].map(v => [v, whole(v)]), y: [15, 16, 17, 18].map(v => [v, whole(v)]) },
  );
  scene.wire([at([0, NOW]), at([3, NOW])], 'track dashed');
  const line = scene.wire(COURSE.map(at), 'curve blue');
  const mark = scene.ring(at([HALF, NOW + 1.5]), 9, 'amber lit');
  const history = scene.ring(at([0.005, degrees(2)]), 6, 'red lit');
  const steps = [
    it`L’anidride carbonica raddoppia in un istante e le rocce cominciano a consumarla. Dopo tre milioni di anni il disturbo è quasi scomparso.`,
    it`Metà del cammino richiede ${number(HALF, 1)} milioni di anni, e i disturbi più piccoli si dimezzano in ${number(SLOWNESS * Math.LN2, 2)}. L’intera storia scritta dell’uomo, cinquemila anni, non esce dal cerchio rosso.`,
  ];
  const show = (k, t) => {
    line.reveal(k ? 1 : t);
    mark.fade(k ? t : 0);
    history.fade(k ? t : 0);
  };
  return { scene, steps, show };
}
