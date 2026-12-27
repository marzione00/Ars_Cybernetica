// Why nothing can stand still on hexagons under the rule of Bays: the highest place of a form, and the empty one above it.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch } from './patch.mjs';

const [FIRST, RIGHT, ABOVE] = [
  [3, 2],
  [4, 2],
  [3, 1],
];
const BELOW = [
  [2, 3],
  [3, 3],
];
const REST = [
  [1, 4],
  [2, 4],
  [4, 4],
  [5, 3],
];

export function figure() {
  const scene = new Sheet(
    it`Un gruppo di esagoni; nella riga più alta si considera il primo da sinistra, che per restare deve avere accanto un compagno a destra, ma allora l’esagono vuoto sopra i due ha due vicini e si riempie`,
  );
  const patch = new Patch(scene, { lattice: 'hexagon', wide: 7, high: 6, size: 54 });
  const [first, right, above] = [FIRST, RIGHT, ABOVE].map(place => patch.centre(place));
  const names = [scene.text(first, 'P'), scene.text(right, 'D'), scene.text(above, 'V')];
  const pair = [first, right].map(end => scene.arrow(end, above, 'arrow red'));
  const steps = [
    it`Si supponga che una forma stia ferma. Nella sua riga più alta si prende il posto più a sinistra, P. Sopra di lui e alla sua sinistra non vi è nessuno, e gli restano tre soli vicini possibili.`,
    it`Per restare occupato P deve averne tre, oppure cinque. Li ha dunque tutti e tre, e fra essi quello alla sua destra, D.`,
    it`Il posto vuoto V tocca sia P sia D, e nessun altro, perché le righe superiori sono deserte. Ha due vicini esatti, e alla generazione seguente si riempie. La forma non era ferma.`,
  ];
  const show = (k, t) => {
    patch.fill(k ? [...BELOW, ...REST] : REST.concat(BELOW.slice(0, 1)), 'blue');
    patch.fill([FIRST], 'amber');
    patch.fill(k ? [RIGHT] : [], 'teal');
    patch.fill(k > 1 && t > 0.5 ? [ABOVE] : [], 'red');
    names[1].fade(k ? 1 : 0);
    names[2].fade(k > 1 ? 1 : 0);
    pair.forEach(arrow => arrow.fade(k > 1 ? t : 0));
  };
  return { scene, steps, show };
}
