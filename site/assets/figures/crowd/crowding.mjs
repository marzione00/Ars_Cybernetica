// Births and deaths for each goat, against the number of goats: where the two lines cross the number stops changing.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { ROOM } from './model.mjs';

export const births = goats => 0.55 - 0.0006 * goats;
export const deaths = (goats, harsh = 0) => 0.15 + 0.0004 * goats + harsh;
export const HARSH = 0.1; // more deaths for each goat, whatever their number
export const rest = (harsh = 0) => ROOM - harsh / 0.001;
const [FEW, MOST] = [40, 600];

export function figure() {
  const scene = new Sheet(
    it`Nascite e morti per ciascuna capra secondo il numero delle capre: le nascite diminuiscono con l’affollamento, le morti aumentano, e le due linee si incrociano a ${whole(ROOM)}; con inverni più duri si incrociano a ${whole(rest(HARSH))}`,
  );
  const at = plot(
    scene,
    { x: [0, MOST, it`capre sull’isolotto`], y: [0, 0.6, it`per ogni capra, in un anno`] },
    {
      x: [0, 100, 200, 300, 400, 500, 600].map(v => [v, whole(v)]),
      y: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map(v => [v, number(v, 1)]),
    },
  );
  const ends = f => [0, MOST].map(n => at([n, f(n)]));
  const born = scene.wire(ends(births), 'curve green');
  const dead = scene.wire(ends(deaths), 'curve red');
  const harsher = scene.wire(
    ends(n => deaths(n, HARSH)),
    'curve red dashed',
  );
  const spots = [
    scene.ring(at([0, births(0)]), 7, 'green lit'),
    scene.ring(at([0, deaths(0)]), 7, 'red lit'),
  ];
  scene.key(
    [0, 330],
    [
      ['green', it`nati per ogni capra`],
      ['red', it`morti per ogni capra`],
    ],
  );
  const steps = [
    it`Con poche capre l’erba abbonda, e per ogni capra nascono più capretti di quante ne muoiano. Il numero aumenta, e la distanza fra le due linee si riduce.`,
    it`Oltre ${whole(ROOM)} le morti prevalgono, e il numero diminuisce. Da qualunque parte si cominci si ritorna all’incrocio.`,
    it`Una serie di inverni duri aggiunge la stessa quota di morti a ogni affollamento. L’incrocio si sposta a ${whole(rest(HARSH))}. L’inverno ha deciso dove, e a ricondurvi le capre è ancora la pendenza delle due linee.`,
  ];
  const COURSES = [
    [FEW, 340, 0],
    [580, ROOM, 0],
    [ROOM, rest(HARSH), HARSH],
  ];
  const show = (k, t) => {
    const [from, to, harsh] = COURSES[k];
    const goats = mix(from, to, t);
    harsher.fade(k === 2 ? 1 : 0);
    dead.fade(k === 2 ? 0.45 : 1);
    born.fade(1);
    const values = [births(goats), deaths(goats, harsh)];
    spots.forEach((spot, i) => {
      const [x, y] = at([goats, values[i]]);
      const [x0, y0] = at([0, [births(0), deaths(0)][i]]);
      spot.shift([x - x0, y - y0]);
    });
  };
  return { scene, steps, show };
}
