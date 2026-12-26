// The kill signal of Kephart and White on eleven machines: who finds the card has the machines around it checked, and the
// alarm goes on only from those where the card is found.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { during } from '../engine/space.mjs';

// The machines, and the links in the direction in which the card has passed or could pass.
const PLACES = [
  [60, 130],
  [200, 60],
  [200, 200],
  [340, 20],
  [340, 100],
  [340, 170],
  [340, 240],
  [480, 60],
  [480, 140],
  [480, 205],
  [60, 240],
];
const TAKEN = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
];
const FREE = [
  [2, 6],
  [4, 7],
  [4, 8],
  [5, 9],
  [0, 10],
];
const EDGE = 18; // from the centre of a machine to where its lines begin
const STRUCK = new Set([0, 1, 2, 3, 4, 5]);
/** The moment in which each machine is cleaned, and the checks that leave at each moment. */
const CLEANED = { 1: 1, 0: 2, 3: 2, 4: 2, 2: 3, 5: 4 };
const CHECKS = {
  2: [
    [1, 0],
    [1, 3],
    [1, 4],
  ],
  3: [
    [0, 2],
    [0, 10],
    [4, 7],
    [4, 8],
  ],
  4: [
    [2, 5],
    [2, 6],
  ],
  5: [[5, 9]],
};

/** The line from one machine to another, or its beginning, from edge to edge. */
function between(from, to, share = 1) {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const point = far => from.map((v, i) => v + ((to[i] - v) * far) / length);
  return [point(EDGE), point(EDGE + (length - 2 * EDGE) * share)];
}
export function figure() {
  const scene = new Sheet(
    it`Undici macchine, sei delle quali portano la scheda: scoperta la prima, l’allarme passa alle vicine e si ferma dove la scheda non c’è`,
  );
  const free = FREE.map(([a, b]) => between(PLACES[a], PLACES[b]));
  for (const ends of free) scene.wire(ends, 'track dashed');
  for (const [a, b] of TAKEN) scene.wire(between(PLACES[a], PLACES[b]), 'curve red');
  const arrows = Object.entries(CHECKS).flatMap(([moment, list]) =>
    list.map(([a, b]) => ({
      moment: Number(moment),
      a,
      b,
      part: scene.arrow(PLACES[a], PLACES[b], 'arrow amber'),
    })),
  );
  const machines = PLACES.map(at => scene.ring(at, 17, ''));
  const marks = PLACES.map(([x, y]) => scene.text([x, y + 5], '', ''));
  scene.key(
    [0, 290],
    [
      ['red', it`porta la scheda`],
      ['amber', it`ripulita: fa controllare le vicine`],
      ['blue', it`controllata: la scheda non c’è`],
    ],
  );
  const steps = [
    it`La scheda è entrata dalla macchina a sinistra ed è passata a cinque altre. Nessuno se n’è ancora accorto.`,
    it`Una delle sei viene scoperta e ripulita. Senza segnale tutto finirebbe qui, e le altre cinque continuerebbero a produrre copie.`,
    it`La scoperta fa controllare le tre macchine con le quali c’è stato uno scambio. Tutte e tre portano la scheda, e vengono ripulite.`,
    it`Ciascuna fa controllare a sua volta le proprie vicine. In una la scheda viene trovata, nelle altre no, e da queste ultime l’allarme non prosegue.`,
    it`L’ultima macchina colpita viene raggiunta lungo la stessa strada percorsa dalla scheda.`,
    it`L’ultimo controllo incontra una macchina intatta, e l’allarme si spegne. Ha potuto propagarsi soltanto dove trovava la scheda.`,
  ];
  const show = (k, t) => {
    for (const { moment, a, b, part } of arrows) {
      const share = k > moment ? 1 : k === moment ? during(t, 0, 0.6) : 0;
      part
        .aim(...between(PLACES[a], PLACES[b], Math.max(0.05, share)))
        .fade(share ? (k === moment ? 1 : 0.4) : 0);
    }
    machines.forEach((machine, i) => {
      const cleaned = CLEANED[i] < k || (CLEANED[i] === k && t > 0.6);
      const checked =
        !STRUCK.has(i) &&
        arrows.some(({ moment, b }) => b === i && (moment < k || (moment === k && t > 0.6)));
      machine.colour(cleaned ? 'amber' : STRUCK.has(i) ? 'red lit' : checked ? 'blue' : '');
      marks[i].write(cleaned ? '✓' : STRUCK.has(i) ? '!' : checked ? '–' : '');
    });
  };
  return { scene, steps, show };
}
