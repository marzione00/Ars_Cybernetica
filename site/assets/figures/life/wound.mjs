// A glider with one place out of order, for each of the places that it occupies or touches: it never becomes a glider
// again.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { put } from '../../system/forms.mjs';
import { Board } from '../../system/life.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch, living } from './patch.mjs';

const [SIZE, SIDE, FROM, AFTER] = [40, 64, 28, 120];

/** What becomes of a glider when each place is inverted: [place, how many are alive after a while]. */
export function wounds() {
  const start = () => put(new Board('square', SIDE), 'glider', [32, 32]);
  const whole = start();
  const near = new Set();
  whole.cells.forEach((alive, i) => {
    if (!alive) return;
    near.add(i);
    for (let k = 0; k < 8; k++) near.add(whole.near[i * 8 + k]);
  });
  return [...near].map(i => {
    const board = start();
    board.set(i, !board.cells[i]);
    for (let g = 0; g < AFTER; g++) board.step();
    return { place: [(i % SIDE) - FROM, Math.floor(i / SIDE) - FROM], left: board.living };
  });
}
export function figure() {
  const scene = new Sheet(
    it`Un aliante e le caselle che lo circondano, colorate secondo ciò che accade se una sola di esse viene invertita: in alcune la figura scompare, nelle altre diventa un’altra cosa`,
  );
  const patch = new Patch(scene, { wide: 9, high: 9, size: SIZE });
  const shape = living(put(new Board('square', SIDE), 'glider', [32, 32]), [FROM, FROM]);
  const all = wounds();
  const lost = all.filter(({ left }) => !left).map(({ place }) => place);
  const other = all.filter(({ left }) => left).map(({ place }) => place);
  const inside = shape.map(place => {
    const [x, y] = patch.centre(place);
    return scene.ring([x, y], 9, '');
  });
  scene.key(
    [400, 120],
    [
      ['blue', it`l’aliante`],
      ['red', it`toccata qui, la figura scompare`],
      ['amber', it`toccata qui, diventa altro`],
    ],
  );
  const steps = [
    it`Un aliante intatto. Ogni quattro generazioni si ritrova una casella più in basso e più a destra.`,
    it`Si inverte una casella, fra quelle che occupa e quelle che lo toccano, e si aspettano ${whole(AFTER)} generazioni. In ${whole(lost.length)} casi su ${whole(all.length)} non resta nulla.`,
    it`Negli altri ${whole(other.length)} restano forme diverse. In nessun caso l’aliante riprende il cammino. La sua figura si conserva finché nulla la tocca, e non si ripara.`,
  ];
  const show = (k, t) => {
    patch.fill(k ? [] : shape, 'blue');
    patch.fill(k ? lost.slice(0, Math.ceil(lost.length * (k === 1 ? t : 1))) : [], 'red');
    patch.fill(k > 1 ? other.slice(0, Math.ceil(other.length * t)) : [], 'amber');
    inside.forEach(ring => ring.fade(k ? 1 : 0));
  };
  return { scene, steps, show };
}
