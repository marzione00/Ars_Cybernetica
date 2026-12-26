// The last mile: two tugs turn a heavy ship, for a pilot who does not know her weight and for one who does.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const BY = 0.01;
const [START, WEIGHT, TUGS] = [20, 8, 3]; // degrees off the route; minutes in which the ship and the tugs obey
/** The angle from the route, when the pilot looks so many minutes ahead. */
export function angles(ahead, { weight = WEIGHT, force = 0.8, time = 30 } = {}) {
  let [angle, turning, pull] = [START, 0, 0];
  const list = [[0, angle]];
  for (let i = 1; i <= time / BY; i++) {
    const wanted = -force * (angle + ahead * turning);
    angle += BY * turning;
    turning += (BY * (pull - turning)) / weight;
    pull += (BY * (wanted - pull)) / TUGS;
    if (i % 10 === 0) list.push([i * BY, angle]);
  }
  return list;
}
export const LOOKS = [0, 2, WEIGHT];

export function figure() {
  const scene = new Sheet(
    it`L’angolo della nave rispetto alla rotta in trenta minuti: senza guardare avanti le oscillazioni crescono, con la previsione adatta a una nave leggera si smorzano lentamente, con quella adatta alla nave vera l’angolo si riduce senza oscillare`,
  );
  const at = plot(
    scene,
    { x: [0, 30, it`minuti`], y: [-40, 40, it`angolo dalla rotta, in gradi`] },
    { x: [0, 10, 20, 30].map(v => [v, whole(v)]), y: [-40, -20, 0, 20, 40].map(v => [v, whole(v)]) },
  );
  const lines = LOOKS.map((ahead, i) =>
    scene.wire(angles(ahead).map(at), `curve ${['red', 'amber', 'teal'][i]}`),
  );
  scene.key(
    [0, 322],
    [
      ['red', it`guarda l’angolo`],
      ['amber', it`pensa a una nave leggera`],
      ['teal', it`conosce la nave`],
    ],
  );
  const steps = [
    it`Il pilota fa tirare i rimorchiatori in proporzione all’angolo che vede. La nave è pesante, obbedisce con otto minuti di ritardo, e le correzioni ingrandiscono l’errore.`,
    it`Tiene conto anche di quanto la nave sta girando, e la immagina quattro volte più leggera di com’è. Le oscillazioni si riducono, e dopo mezz’ora non sono ancora finite.`,
    it`La conosce, e corregge l’angolo che la nave avrà fra otto minuti. Il regolatore contiene una copia di ciò che regola.`,
  ];
  const show = (k, t) => lines.forEach((part, i) => part.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
