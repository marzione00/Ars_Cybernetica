// The free positions under each window of a detector: the window that has the fewest decides how many versions there are.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HARMFUL, freeIn, versionsOf } from './model.mjs';

const [LENGTH, R, CELL] = [16, 8, 34];
const PLACES = LENGTH - R + 1;
/** Three cards: which positions may change, with 1. */
export const MARKS = ['1111111111111111', '1011011011011010', HARMFUL];

export function figure() {
  const scene = new Sheet(
    it`Tre schede e il numero di posizioni libere sotto ciascuna finestra del rilevatore: otto se tutto può cambiare, cinque se la parte dannosa è sparsa, due se le sue sei posizioni sono contigue`,
  );
  const at = i => i * (CELL + 2);
  const cells = Array.from({ length: LENGTH }, (_, i) => scene.cell([at(i), 0], [CELL, 34]));
  scene.text([-14, 22], it`scheda`, 'end quiet');
  const foot = 300;
  const tall = 22;
  const bars = Array.from({ length: PLACES }, (_, i) =>
    Array.from({ length: R }, (_, k) =>
      scene.cell([at(i) + at(3.5), foot - (k + 1) * tall], [CELL, tall - 3], ''),
    ),
  );
  scene.text([at(3.5) - 12, foot - 4], it`posizioni libere`, 'end quiet');
  Array.from({ length: PLACES }, (_, i) =>
    scene.text([at(i) + at(3.5) + CELL / 2, foot + 20], whole(i + 1), 'quiet'),
  );
  scene.text([at(8), foot + 44], it`posizione da cui comincia la finestra`, 'quiet');
  const told = scene.text([at(8), 70], it`versioni possibili: ${whole(256)}`, 'loud');
  const least = MARKS.map(marks =>
    Math.min(...Array.from({ length: PLACES }, (_, i) => freeIn(marks, i, R))),
  );
  const steps = [
    it`Una scheda che possa cambiare per intero. Sotto ogni finestra vi sono otto posizioni libere, e la scheda può essere scritta in ${whole(versionsOf(MARKS[0]))} modi, cioè 2⁸.`,
    it`Sei posizioni sono necessarie al danno, e sono sparse. La finestra più povera ne ha libere ${whole(least[1])}, e le versioni si riducono a ${whole(versionsOf(MARKS[1]))}.`,
    it`Le sei posizioni sono contigue, come nella scheda della terza serra. Tre finestre le contengono tutte e ne hanno libere ${whole(least[2])}. Le versioni sono ${whole(versionsOf(MARKS[2]))}.`,
  ];
  const show = k => {
    const marks = MARKS[k];
    cells.forEach((cell, i) =>
      cell.write(marks[i] === '1' ? '·' : '×').colour(marks[i] === '1' ? 'blue' : 'red'),
    );
    bars.forEach((bar, i) => {
      const free = freeIn(marks, i, R);
      bar.forEach((one, level) => one.fade(level < free ? 1 : 0.12));
      bar.forEach(one => one.colour(free === least[k] ? 'amber' : 'blue'));
    });
    told.write(it`versioni possibili: ${whole(versionsOf(marks))}`);
  };
  return { scene, steps, show };
}
