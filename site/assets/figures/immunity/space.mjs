// The space of the shapes of Perelson and Oster, on a sheet: each detector covers a disc, and the part that is covered
// is measured on a grid of points.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';

const [WIDE, HIGH, R] = [560, 250, 34];
const COUNTS = [0, 10, 40, 160];

export function figure() {
  const random = generator(7);
  const point = () => [random.below(WIDE * 10) / 10, random.below(HIGH * 10) / 10];
  const centres = Array.from({ length: COUNTS.at(-1) }, point);
  const antigens = Array.from({ length: 26 }, point);
  const reach = (list, [x, y]) => list.some(([a, b]) => Math.hypot(a - x, b - y) <= R);
  const covered = n => {
    let [inside, all] = [0, 0];
    for (let x = 2; x < WIDE; x += 4)
      for (let y = 2; y < HIGH; y += 4) {
        all++;
        if (reach(centres.slice(0, n), [x, y])) inside++;
      }
    return inside / all;
  };
  const shares = COUNTS.map(covered);
  const scene = new Sheet(
    it`Uno spazio di forme sul quale ciascun rilevatore copre un cerchio; aumentando i rilevatori la parte scoperta si riduce`,
  );
  scene.cell([0, 0], [WIDE, HIGH], '', 'board');
  const discs = centres.map(centre => scene.ring(centre, R, 'blue'));
  const marks = antigens.map(at => scene.ring(at, 4, 'amber'));
  scene.key(
    [0, HIGH + R + 14],
    [
      ['blue', it`cerchio di riconoscimento di un rilevatore`],
      ['amber', it`antigene riconosciuto`],
      ['', it`antigene che sfugge`],
    ],
  );
  const told = k => it`${COUNTS[k]} rilevatori coprono il ${percent(shares[k], 0)} dello spazio.`;
  const steps = [
    it`Ogni punto del foglio è una forma possibile. Forme vicine si somigliano, e i cerchietti sono ventisei antigeni presi a caso.`,
    told(1) + ' ' + it`Ciascuno riconosce tutto ciò che cade entro la sua soglia.`,
    told(2) +
      ' ' +
      it`I cerchi cominciano a sovrapporsi, e un antigene può essere riconosciuto da più rilevatori diversi.`,
    told(3) +
      ' ' +
      it`La sovrapposizione è ormai la regola: ogni nuovo rilevatore aggiunge poco, mentre la perdita di uno qualsiasi non lascia quasi traccia.`,
  ];
  const show = (k, t) => {
    const n = k ? Math.round(mix(COUNTS[k - 1], COUNTS[k], t)) : 0;
    discs.forEach((disc, i) => disc.fade(i < n ? 1 : 0));
    marks.forEach((mark, i) => mark.colour(reach(centres.slice(0, n), antigens[i]) ? 'amber' : ''));
  };
  return { scene, steps, show };
}
