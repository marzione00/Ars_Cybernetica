// The three conditions of a selective system: all of them, and each one taken away in turn.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { MATCHES } from './measured.mjs';

const EVERY = 20; // rounds between two measures
const CHANGE = 10; // the measure at which another card arrives

export function figure() {
  const scene = new Sheet(
    it`Quante posizioni su sedici corrispondono alla scheda, in media, nel corso di quattrocento turni: con le tre condizioni la corrispondenza sale, cade quando la scheda cambia e risale; senza varietà si ferma prima, senza incontro resta a otto, senza moltiplicazione si ferma poco sopra nove`,
  );
  const at = plot(
    scene,
    { x: [0, 400, it`turni`], y: [7, 13, it`posizioni che corrispondono, in media`] },
    {
      x: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
      y: [8, 9, 10, 11, 12, 13].map(v => [v, whole(v)]),
    },
  );
  scene.wire([at([CHANGE * EVERY, 7]), at([CHANGE * EVERY, 13])], 'track dashed');
  scene.text([at([CHANGE * EVERY, 13])[0] + 8, 16], it`arriva un’altra scheda`, 'start quiet');
  const colours = { all: 'teal', still: 'blue', blind: 'red', barren: 'amber' };
  const lines = Object.entries(colours).map(([name, colour]) =>
    scene.wire(
      MATCHES[name].map((v, i) => at([i * EVERY, v])),
      `curve ${colour}`,
    ),
  );
  scene.key(
    [0, 322],
    [
      ['teal', it`tutte e tre`],
      ['blue', it`senza varietà`],
      ['red', it`senza incontro`],
      ['amber', it`senza copie`],
    ],
  );
  const steps = [
    it`Quattrocento rilevatori presi a caso. Quelli che somigliano di più alla scheda durano di più, i posti liberi vanno a copie dei superstiti, e qualche copia è diversa dall’originale. La somiglianza cresce, e ricresce quando la scheda cambia.`,
    it`Senza errori di copia la prima ascesa è identica, perché la varietà iniziale è sufficiente. Contro la seconda scheda ne è rimasta poca, e l’ascesa si arresta.`,
    it`Se la durata non dipende dalla scheda, i rilevatori si copiano e variano senza alcuna direzione.`,
    it`Se i posti liberi vanno a rilevatori nuovi, i migliori durano a lungo e muoiono senza discendenti. La somiglianza sale fino a nove posizioni e mezzo, e non oltre.`,
  ];
  const show = (k, t) => lines.forEach((part, i) => part.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
