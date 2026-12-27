// One of the two landscapes, while the other species changes: the place is the same, the height is another.
import { it } from '../../common/i18n.mjs';
import { number } from '../../common/numbers.mjs';
import { Scene } from '../engine/scene.mjs';
import { mix } from '../engine/space.mjs';
import { SIDE, cells, climb, height } from './terrain.mjs';

const [STEP, TALL, GROUND] = [30, 190, 0.36];
const START = [4, 4];
const FIRST = climb(START, 0);
const SECOND = climb(FIRST.at(-1), 1);
const THIRD = climb(SECOND.at(-1), 2);
/** Each moment: the landscapes before and after, and the way that is walked. */
export const MOMENTS = [
  { from: 0, to: 0, way: [START] },
  { from: 0, to: 0, way: FIRST },
  { from: 0, to: 1, way: [FIRST.at(-1)] },
  { from: 1, to: 1, way: SECOND },
  { from: 1, to: 2, way: [SECOND.at(-1)] },
  { from: 2, to: 2, way: THIRD },
];
/** The height at the end of each moment. */
export const HEIGHTS = MOMENTS.map(({ to, way }) => height(way.at(-1), to));

export function figure() {
  const scene = new Scene(
    it`Un paesaggio di colonne sul quale una specie sale fino a una cima; quando l’altra specie cambia le colonne si alzano e si abbassano, la cima diventa una valle, e la salita ricomincia`,
  );
  const wide = SIDE * STEP;
  scene.box([-14, -14, -8], [wide + 26, wide + 26, 8], 'board');
  const columns = cells.map(([x, y]) => scene.column([x * STEP, y * STEP, 0], [STEP - 4, STEP - 4]));
  scene.room([0, 0, TALL * 0.7]);
  const ball = scene.above(() => scene.ball([0, 0, 0], 10, 'amber'));
  const told = scene.plate([0, wide, 0], [-10, 60], it`adattamento ${number(0.5, 2)}`, 'amber');
  const h = HEIGHTS.map(value => number(value, 2));
  const steps = [
    it`Ogni colonna è una combinazione di due caratteri, e la sua altezza è l’adattamento della specie che la possiede. La specie parte dal centro, a ${h[0]}.`,
    it`A ogni passo prova una combinazione vicina e vi rimane se è più alta. Raggiunge una cima, a ${h[1]}, dove nessun passo la farebbe più salire.`,
    it`L’altra specie cambia un carattere. La prima non si è mossa, e tuttavia il suo adattamento scende a ${h[2]}, perché il terreno sotto di lei è diverso.`,
    it`La salita ricomincia da una posizione che prima era la migliore, e termina su un’altra cima, a ${h[3]}.`,
    it`L’altra specie cambia ancora. L’adattamento scende di nuovo, a ${h[4]}.`,
    it`Dopo tre salite la specie si trova a ${h[5]}, un poco più in basso che alla fine della prima. Il lavoro compiuto è servito a compensare i movimenti dell’altra.`,
  ];
  const show = (k, t) => {
    const { from, to, way } = MOMENTS[k];
    const tall = cell => mix(height(cell, from), height(cell, to), t);
    columns.forEach((column, i) => {
      const value = tall(cells[i]);
      column.grow((value - GROUND) * TALL).colour(value > 0.6 ? 'blue' : '');
    });
    const at = t * (way.length - 1);
    const [a, b] = [way[Math.floor(at)], way[Math.ceil(at)]];
    const share = at - Math.floor(at);
    const value = mix(tall(a), tall(b), share);
    const place = a.map((v, i) => (mix(v, b[i], share) + 0.43) * STEP);
    ball.shift([...place, (value - GROUND) * TALL + 11]);
    told.write(it`adattamento ${number(value, 2)}`);
  };
  return { scene, steps, show };
}
