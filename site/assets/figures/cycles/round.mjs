// The journey of the carbon: from the volcanoes to the air, with the rain into the rocks, to the bottom of the sea and
// back.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDE, HIGH] = [170, 48];
const PLACES = [
  [0, 0],
  [390, 0],
  [390, 170],
  [0, 170],
];

export function figure() {
  const scene = new Sheet(
    it`Il cammino del carbonio in quattro tappe disposte in cerchio: i vulcani lo versano nell’aria, la pioggia lo porta sulle rocce, i fiumi lo portano sul fondo del mare come calcare, e la crosta che sprofonda lo restituisce ai vulcani`,
  );
  const names = [it`vulcani`, it`aria`, it`rocce bagnate`, it`fondo del mare`];
  const HUES = ['red', 'blue', 'amber', 'teal'];
  const cells = PLACES.map((at, i) => scene.cell(at, [WIDE, HIGH], names[i], HUES[i]));
  const ways = [
    [
      [176, 24],
      [384, 24],
    ],
    [
      [475, 54],
      [475, 164],
    ],
    [
      [384, 194],
      [176, 194],
    ],
    [
      [85, 164],
      [85, 54],
    ],
  ].map(([from, to], i) => scene.arrow(from, to, `arrow ${HUES[i]}`));
  const steps = [
    it`I vulcani versano anidride carbonica nell’aria, più o meno nella stessa misura ogni anno. Se nulla la togliesse, la quantità aumenterebbe senza fine.`,
    it`L’anidride carbonica si scioglie nella pioggia e la rende leggermente acida. L’acqua scioglie le rocce, tanto più rapidamente quanto più fa caldo.`,
    it`I fiumi portano al mare ciò che si è sciolto. Là diventa calcare, quasi sempre nei gusci di organismi, e si deposita sul fondo.`,
    it`Il fondo del mare si muove e in milioni di anni sprofonda. Il calcare si scompone nel calore e il gas ritorna ai vulcani.`,
  ];
  const show = (k, t) => {
    ways.forEach((way, i) => way.fade(i < k ? 1 : i === k ? t : 0));
    cells.forEach((cell, i) => cell.fade(i <= k + 1 || k === 3 ? 1 : 0));
  };
  return { scene, steps, show };
}
