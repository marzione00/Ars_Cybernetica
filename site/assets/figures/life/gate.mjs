// Two gliders that meet and leave nothing: whoever arrives says «no», and a row of gliders becomes a message.
import { it } from '../../common/i18n.mjs';
import { Board } from '../../system/life.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch, living } from './patch.mjs';

const GLIDER = [
  [1, 0],
  [2, 1],
  [0, 2],
  [1, 2],
  [2, 2],
];
const [WIDE, HIGH, SIZE] = [37, 19, 13];
export const MEETING = 32; // generations after which the two have vanished
const LONG = 56;

/** The course of the board with the first glider and, if asked, with the second one, which comes from the right. */
export function meeting(second) {
  const board = new Board('square', 80);
  for (const [x, y] of GLIDER) board.set(board.at(26 + x, 21 + y), true);
  if (second) for (const [x, y] of GLIDER) board.set(board.at(46 - x, 22 + y), true);
  const kept = [];
  for (let t = 0; t <= LONG; t++) {
    kept.push(living(board, [18, 20]));
    board.step();
  }
  return kept;
}
export function figure() {
  const scene = new Sheet(
    it`Un aliante scende da sinistra verso l’uscita in basso a destra; se da destra ne arriva un altro i due si incontrano, scompaiono, e dall’uscita non passa nulla`,
  );
  const patch = new Patch(scene, { wide: WIDE, high: HIGH, size: SIZE });
  scene.text([9.5 * SIZE, -14], 'A');
  scene.text([27.5 * SIZE, -14], 'B');
  scene.text([24 * SIZE, HIGH * SIZE + 24], it`uscita`);
  const [alone, together] = [meeting(false), meeting(true)];
  const steps = [
    it`Si stabilisce che un aliante in arrivo significa «uno» e la sua assenza «zero». Da A arriva un aliante, da B nulla.`,
    it`L’aliante di A attraversa il riquadro e raggiunge l’uscita. Con A uguale a uno e B uguale a zero esce uno.`,
    it`Ora ne arrivano due. Le tracce segnano il cammino percorso, e si dirigono verso lo stesso punto.`,
    it`Dopo ${MEETING} generazioni ne restano soltanto le tracce, e dall’uscita non passa niente. Il riquadro calcola «A e non B». Con molte di queste porte si compone qualunque calcolo.`,
  ];
  const spans = [
    [alone, 0, 0],
    [alone, 0, LONG],
    [together, 0, 16],
    [together, 16, LONG],
  ];
  const show = (k, t) => {
    const [course, from, to] = spans[k];
    const now = Math.round(from + (to - from) * t);
    const places = course[now];
    patch.fill(
      course
        .slice(0, now)
        .filter((_, i) => i % 4 === 0)
        .flat(),
      '',
    ); // where they have been
    patch.fill(k > 1 ? [] : places, 'blue').fill(k > 1 ? places : [], 'amber');
  };
  return { scene, steps, show };
}
