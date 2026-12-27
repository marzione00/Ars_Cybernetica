// The rule of Conway on one place at a time: how many of the eight around it are alive decides its next state.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch } from './patch.mjs';

const [SIDE, STEP] = [34, 176];
// Three rows of three, with the place that is looked at in the middle: who is alive around it, and whether it is.
const CASES = [
  { around: [[0, 0]], alive: true },
  {
    around: [
      [0, 0],
      [2, 1],
      [1, 2],
    ],
    alive: true,
  },
  {
    around: [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [2, 2],
    ],
    alive: true,
  },
  {
    around: [
      [2, 0],
      [0, 1],
      [1, 2],
    ],
    alive: false,
  },
];
const next = ({ around, alive }) => around.length === 3 || (alive && around.length === 2);

export function figure() {
  const scene = new Sheet(
    it`Quattro caselle, ciascuna con le otto che la circondano, prima e dopo: con un vicino muore, con tre resta, con cinque muore; una casella vuota con tre vicini si riempie`,
  );
  const titles = [it`sola`, it`in compagnia`, it`soffocata`, it`nascita`];
  const parts = CASES.map((one, i) => {
    const left = i * STEP;
    const before = new Patch(scene, { wide: 3, high: 3, size: SIDE, corner: [left, 0] });
    const after = new Patch(scene, { wide: 3, high: 3, size: SIDE, corner: [left, 170] });
    scene.text([left + 1.5 * SIDE, -16], titles[i]);
    scene.text([left + 1.5 * SIDE, 126], it`vicini: ${whole(one.around.length)}`, 'quiet');
    const arrow = scene.arrow([left + 1.5 * SIDE, 136], [left + 1.5 * SIDE, 162]);
    return { ...one, before, after, arrow };
  });
  const steps = [
    it`Ogni casella guarda le otto che la toccano, di lato e di spigolo, e conta quelle occupate. Qui si osserva soltanto la casella al centro.`,
    it`Una casella occupata con meno di due vicini si svuota, e così una con più di tre. Con due o con tre resta occupata.`,
    it`Una casella vuota con esattamente tre vicini si riempie. Tutte le caselle cambiano nello stesso istante, e la regola non dice altro.`,
  ];
  const show = (k, t) =>
    parts.forEach((one, i) => {
      one.before.fill(one.around, 'blue').fill(one.alive ? [[1, 1]] : [], 'amber');
      const seen = k > (i < 3 ? 0 : 1) || (k === (i < 3 ? 1 : 2) && t > 0.5);
      one.arrow.fade(seen ? 1 : 0.2);
      one.after.fill(seen && next(one) ? [[1, 1]] : [], 'amber');
    });
  return { scene, steps, show };
}
