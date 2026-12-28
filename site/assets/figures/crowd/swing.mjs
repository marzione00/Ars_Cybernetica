// The same goats when the grass needs years to grow again: their number after a hundred years, for three delays.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { inTurn, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { ROOM, delayed } from './model.mjs';

const YEARS = 80;
export const DELAYS = [0.5, 3, 5]; // years
export const COURSES = DELAYS.map(delay => delayed(delay, YEARS, 40));

export function figure() {
  const scene = new Sheet(
    it`Il numero delle capre per ${whole(YEARS)} anni: se l’erba ricresce in sei mesi si ferma a ${whole(ROOM)}, se impiega tre anni vi arriva oscillando, se ne impiega cinque non si ferma mai`,
  );
  const at = plot(
    scene,
    { x: [0, YEARS, it`anni`], y: [0, 1200, it`capre sull’isolotto`], height: 280 },
    {
      x: [0, 20, 40, 60, 80].map(v => [v, whole(v)]),
      y: [0, 200, 400, 600, 800, 1000, 1200].map(v => [v, whole(v)]),
    },
  );
  const lines = COURSES.map((course, i) =>
    scene.wire(course.filter((_, k) => k % 3 === 0).map(at), `curve ${['green', 'blue', 'red'][i]}`),
  );
  scene.key(
    [0, 352],
    [
      ['green', it`l’erba ricresce in sei mesi`],
      ['blue', it`in tre anni`],
      ['red', it`in cinque anni`],
    ],
  );
  const steps = [
    it`Se l’erba mangiata ricresce in sei mesi, le capre sentono subito di essere troppe. Il loro numero sale e si ferma.`,
    it`Con tre anni di ritardo continuano ad aumentare quando il pascolo è già consumato, oltrepassano il limite e vi ritornano dopo qualche oscillazione.`,
    it`Con cinque anni le oscillazioni non si spengono più. Il limite è sempre ${whole(ROOM)}, e l’isolotto passa da più di mille capre a meno di trenta.`,
  ];
  return { scene, steps, show: inTurn(lines) };
}
