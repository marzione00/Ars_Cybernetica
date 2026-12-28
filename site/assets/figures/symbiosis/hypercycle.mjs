// Three messages that help one another in a ring, and a fourth that takes the help and gives none: the area of each disc
// is its share of the vessel, by the equations of messages.mjs.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { vessel } from './messages.mjs';

const CENTRES = [
  [280, 40],
  [372, 200],
  [188, 200],
  [500, 90],
];
const COLOURS = ['blue', 'amber', 'teal', 'red'];
const LARGEST = 62; // the radius of a message that is alone
// Everyone for himself, the ring, the ring with a parasite that is helped half as much again.
const COURSES = [
  vessel({ help: 0, favour: 0, start: [0.33, 0.33, 0.34, 0], time: 90 }),
  vessel({ help: 1, favour: 0, start: [0.34, 0.33, 0.33, 0], time: 40 }),
  vessel({ help: 1, favour: 1.5 }),
];
export const ENDS = COURSES.map(course => course.at(-1));

const disc = ([x, y], share) => {
  const radius = 2 + (LARGEST - 2) * Math.sqrt(share);
  return Array.from({ length: 40 }, (_, i) => {
    const angle = (Math.PI * i) / 20;
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });
};
/** From the edge of a place to the edge of another. */
function between([x0, y0], [x1, y1], margin) {
  const length = Math.hypot(x1 - x0, y1 - y0);
  const [u, v] = [(x1 - x0) / length, (y1 - y0) / length];
  return [
    [x0 + u * margin, y0 + v * margin],
    [x1 - u * margin, y1 - v * margin],
  ];
}

export function figure() {
  const scene = new Sheet(
    it`Tre messaggi disposti ad anello, uniti da frecce che indicano l’aiuto di ciascuno al seguente, e un quarto che riceve aiuto dal primo e non ne dà; l’area di ogni disco è la quota di posto che il messaggio occupa`,
  );
  scene.room([100, -40], [600, 284]);
  const names = [it`primo`, it`secondo`, it`terzo`, it`parassita`];
  const discs = CENTRES.map((centre, i) => scene.tile(disc(centre, 0.33), COLOURS[i]));
  const helps = [
    [0, 1],
    [1, 2],
    [2, 0],
    [0, 3],
  ].map(([from, to]) => scene.arrow(...between(CENTRES[from], CENTRES[to], 44), `arrow ${COLOURS[from]}`));
  const labels = CENTRES.map(([x, y], i) => scene.text([x, y + (i ? 78 : -68)], names[i]));
  const steps = [
    it`Senza aiuto i tre messaggi si contendono le stesse sostanze. Il primo si copia un poco più rapidamente, e alla fine occupa il ${percent(ENDS[0][0])} del posto.`,
    it`Se ciascuno favorisce la copia del seguente, e il terzo quella del primo, restano tutti e tre. Chi rallenta frena anche gli altri, e nessuno può prevalere.`,
    it`Un messaggio riceve dal primo una volta e mezza l’aiuto che ne riceve il secondo, e non ne dà ad alcuno. Il secondo viene soppiantato, e con esso il terzo che ne dipendeva. Il parassita occupa il ${percent(ENDS[2][3])} del posto.`,
  ];
  const show = (k, t) => {
    const shares = COURSES[k][Math.round(t * (COURSES[k].length - 1))];
    discs.forEach((one, i) => one.draw(disc(CENTRES[i], shares[i])).fade(i < 3 || k === 2 ? 1 : 0));
    labels.forEach((one, i) => one.write(`${names[i]} ${percent(shares[i])}`).fade(i < 3 || k === 2 ? 1 : 0));
    helps.forEach((one, i) => one.fade(k > (i < 3 ? 0 : 1) ? 1 : 0));
  };
  return { scene, steps, show };
}
