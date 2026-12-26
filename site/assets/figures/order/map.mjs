// How the difference between two states changes at a stroke (Derrida and Pomeau, 1986).
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { after, remains } from './model.mjs';

const START = { 2: 0.9, 3: 0.05 };
/** The staircase between the curve and the diagonal, from a first difference. */
function stairs(K, strokes) {
  const list = [[START[K], 0]];
  let d = START[K];
  for (let i = 0; i < strokes; i++) {
    const next = after(d, K);
    list.push([d, next], [next, next]);
    d = next;
  }
  return list;
}

export function figure() {
  const scene = new Sheet(
    it`La differenza dopo un rintocco in funzione di quella di prima: con due lampade osservate la curva sta sotto la diagonale e la differenza si annulla, con tre la attraversa e la differenza si ferma a trentotto centesimi`,
  );
  const at = plot(
    scene,
    {
      x: [0, 1, it`lampade diverse prima del rintocco`],
      y: [0, 1, it`lampade diverse dopo`],
      width: 420,
      height: 320,
    },
    { x: [0, 0.5, 1].map(v => [v, percent(v)]), y: [0, 0.5, 1].map(v => [v, percent(v)]) },
  );
  scene.wire([at([0, 0]), at([1, 1])], 'track dashed');
  const curves = [2, 3].map((K, i) =>
    scene.wire(along(0, 1, d => after(d, K)).map(at), `curve ${['blue', 'red'][i]}`),
  );
  const paths = [
    scene.wire(stairs(2, 12).map(at), 'curve amber'),
    scene.wire(stairs(3, 9).map(at), 'curve amber'),
  ];
  scene.key(
    [450, 60],
    [
      ['blue', 'K = 2'],
      ['red', 'K = 3'],
    ],
  );
  scene.room([560, 60]);
  const steps = [
    it`Con due lampade osservate la curva si trova sempre sotto la diagonale. A ogni rintocco due corridoi diversi si somigliano di più.`,
    it`Partendo da corridoi quasi opposti la differenza scende a gradini, e in pochi rintocchi è trascurabile.`,
    it`Con tre la curva comincia sopra la diagonale. Una lampada toccata in un corridoio ne altera altre, e la differenza cresce.`,
    it`Si arresta dove la curva attraversa la diagonale, a ${number(remains(3), 3)}. Più di un terzo delle lampade ha perduto ogni rapporto con lo stato che avrebbe avuto.`,
  ];
  const show = (k, t) => {
    curves[1].fade(k >= 2 ? 1 : 0.2);
    curves[0].fade(k >= 2 ? 0.3 : 1);
    paths[0].fade(k === 1 ? 1 : 0).reveal(k === 1 ? t : 1);
    paths[1].fade(k === 3 ? 1 : 0).reveal(k === 3 ? t : 1);
  };
  return { scene, steps, show };
}
