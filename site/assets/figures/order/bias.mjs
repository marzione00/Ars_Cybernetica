// The border between order and disorder: how many lamps are watched, and how often a rule gives the same answer.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mixPoint } from '../engine/space.mjs';
import { border } from './model.mjs';

const PLACES = [
  [2, 0.5],
  [4, 0.5],
  [4, 0.75],
  [4, 0.9],
  [8, 0.9],
];

export function figure() {
  const scene = new Sheet(
    it`Un piano con il numero di lampade osservate in orizzontale e la prevalenza di una risposta in verticale; una curva che sale separa la regione ordinata, in alto a sinistra, da quella disordinata`,
  );
  const at = plot(
    scene,
    {
      x: [1, 9, it`lampade osservate da ciascuna`],
      y: [0.5, 1, it`frequenza della risposta più comune`],
    },
    {
      x: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(v => [v, whole(v)]),
      y: [0.5, 0.6, 0.7, 0.8, 0.9, 1].map(v => [v, percent(v)]),
    },
  );
  const line = along(2, 9, border, 60).map(at);
  scene.tile([at([1, 0.5]), ...line, at([9, 1]), at([1, 1])], 'blue');
  scene.wire(line, 'curve blue');
  scene.text(at([2.6, 0.9]), it`ordine`, '');
  scene.text(at([6.6, 0.62]), it`disordine`, '');
  const mark = scene.ring([0, 0], 9, 'amber lit');
  const steps = [
    it`Due lampade osservate e regole senza preferenze. I sentieri si trovano proprio sul confine.`,
    it`Con quattro lampade osservate le figure diventano irregolari e lunghissime.`,
    it`Se gli apprendisti preferiscono una delle due risposte, tre volte su quattro, il disordine si attenua senza scomparire.`,
    it`Con nove volte su dieci le lampade ritornano ordinate. Il confine per quattro si trova all’${percent(border(4))}.`,
    it`Con otto lampade osservate la stessa preferenza non basta più. Il confine è salito al ${percent(border(8))}.`,
  ];
  const show = (k, t) => mark.shift(at(mixPoint(PLACES[Math.max(0, k - 1)], PLACES[k], t)));
  return { scene, steps, show };
}
