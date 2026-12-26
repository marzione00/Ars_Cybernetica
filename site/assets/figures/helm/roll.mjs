// The roll of the crew, open on the deck at the line of the helmsman, among the things that hold themselves.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { hull } from '../hull.mjs';

const [X, Y, W, D, LINES] = [150, 74, 190, 66, 7];
const BLANK = 3; // the line that nobody has filled

export function figure() {
  const scene = new Scene(
    it`Il ponte dell’Anfitrite con il ruolo di equipaggio aperto: tutte le righe sono scritte tranne una, e intorno stanno il regolatore a sfere, una vasca, una fila di lampade e una piccola serra`,
  );
  hull(scene);
  // The governor, the tank, the lamps and the greenhouse, behind the roll.
  scene.wire(
    [
      [92, 40, 0],
      [92, 40, 62],
    ],
    'curve',
  );
  for (const side of [-1, 1]) {
    const ball = [92 + side * 17, 40 - side * 7, 36];
    scene.wire([[92, 40, 62], ball], 'curve blue');
    scene.ball(ball, 6, 'blue');
  }
  scene.box([148, 22, 0], [46, 32, 22], 'teal');
  for (let k = 0; k < 5; k++) {
    scene.disc([228 + k * 24, 38, 0], 4, 14, k % 2 ? 'amber' : '');
    scene.ball([228 + k * 24, 38, 19], 5, k % 2 ? 'amber' : '');
  }
  scene.box([362, 18, 0], [62, 40, 34], 'green');
  // The two pages of the roll.
  for (const page of [0, 1]) {
    const left = X + (page * W) / 2;
    scene.tile(
      [
        [left, Y, 1],
        [left + W / 2, Y, 1],
        [left + W / 2, Y + D, 1],
        [left, Y + D, 1],
      ],
      'board',
    );
    for (let line = 0; line < LINES; line++) {
      const y = Y + 8 + (line * (D - 14)) / (LINES - 1);
      const empty = page === 1 && line === BLANK;
      const ends = [
        [left + 10, y, 2],
        [left + W / 2 - (empty ? 8 : 14 + ((line * 7 + page * 5) % 4) * 7), y, 2],
      ];
      scene.wire(ends, empty ? 'curve amber dashed' : 'curve');
    }
  }
  scene.plate([92, 40, 62], [-70, -14], it`un progetto`, 'blue');
  scene.plate([171, 38, 22], [-10, -96], it`una ricerca`, 'teal');
  scene.plate([276, 38, 24], [30, -96], it`una moltitudine`, 'amber');
  scene.plate([X + W - 30, Y + 34, 2], [40, 96], it`timoniere: . . . . . .`, 'amber');
  return { scene };
}
