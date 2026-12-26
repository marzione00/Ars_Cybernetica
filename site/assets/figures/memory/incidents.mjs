// The five attacks on which Glickman, Balthrop and Forrest tried LISYS (2005): how many packets each one sent, and in how
// many of 120 trials the system flagged at least one of them.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

const RUNS = 120;
export const ATTACKS = [
  [12, 1],
  [27, 99],
  [56, 83],
  [284, 119],
  [576, 109],
];
const [WIDTH, HEIGHT, STEP] = [420, 26, 44];

export function figure() {
  const scene = new Sheet(
    it`Cinque attacchi ordinati per numero di pacchetti: quello di dodici è segnalato in una prova su centoventi, gli altri in almeno ottantatré`,
  );
  scene.text([-14, -12], it`pacchetti inviati`, 'end quiet');
  scene.text([0, -12], it`prove in cui l’attacco è stato segnalato, su ${RUNS}`, 'start quiet');
  ATTACKS.forEach(([packets, flagged], i) => {
    const y = i * STEP + 4;
    scene.cell([0, y], [WIDTH, HEIGHT], '', 'board');
    scene.cell([0, y], [(WIDTH * flagged) / RUNS, HEIGHT], '', flagged > 1 ? 'amber' : 'red');
    scene.text([-14, y + 18], whole(packets), 'end');
    scene.text([WIDTH + 14, y + 18], whole(flagged), 'start');
  });
  return { scene };
}
