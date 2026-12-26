// How a hole arises: a string outside self whose windows of r bits all belong to self, each in its own place.
import { it } from '../../common/i18n.mjs';
import { recognisable } from '../../system/strings.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [R, W, X] = [4, 40, 150];
const SELF = ['01101001', '10101110'];
const HOLE = '01101110';

export function figure() {
  const own = SELF.map(text => parseInt(text, 2));
  const free = recognisable(own, 8, R);
  let lost = 0;
  for (let item = 0; item < 256; item++) if (!own.includes(item) && !free(item)) lost++;
  const scene = new Sheet(
    it`Due stringhe del proprio e una terza, estranea, le cui finestre di quattro bit compaiono tutte nelle prime due`,
  );
  const rows = [...SELF, HOLE].map((text, i) => scene.row([X, i * 62], [...text], { w: W - 3, h: 38 }));
  [it`proprio, A`, it`proprio, B`, it`estranea`].forEach((text, i) =>
    scene.text([0, i * 62 + 25], text, 'start ' + (i < 2 ? 'blue' : 'amber')),
  );
  const from = [0, 0, 1, 1, 1]; // the string of self that holds the window in each place
  const box = y => place => [
    [X + place * W - 5, y - 5],
    [X + (place + R) * W + 1, y - 5],
    [X + (place + R) * W + 1, y + 43],
    [X + place * W - 5, y + 43],
    [X + place * W - 5, y - 5],
  ];
  const [frame, source] = [scene.wire(box(124)(0), 'curve amber'), scene.wire(box(0)(0), 'curve blue')];
  scene.room([X + 8 * W + 40, 0]);
  const window = place => HOLE.slice(place, place + R);
  const steps = [
    it`A e B appartengono al registro. La terza stringa ne è fuori, e la si vorrebbe scoprire con una soglia di quattro bit contigui.`,
    ...from.map((one, place) =>
      [
        it`Un rilevatore che la riconoscesse nelle posizioni ${place + 1}–${place + R} dovrebbe contenere ${window(place)}. La stringa ${'AB'[one]} porta gli stessi bit nelle stesse posizioni, e la selezione lo avrebbe eliminato.`,
      ].join(''),
    ),
    it`Le finestre possibili sono finite, e nessuna è praticabile. La stringa estranea è una lacuna: con queste due stringhe di otto bit ve ne sono ${lost} in tutto.`,
  ];
  const show = (k, t) => {
    const place = k - 1;
    const on = k > 0 && place < from.length;
    frame.fade(on ? 1 : 0);
    source.fade(on ? t : 0);
    if (on) {
      frame.draw(box(124)(place));
      source.draw(box(from[place] * 62)(place));
    }
    rows.forEach((row, i) =>
      row.forEach((cell, j) => {
        const lit = on && j >= place && j < place + R && (i === 2 || i === from[place]);
        const end = k > from.length && i === 2;
        cell.colour(lit ? (i === 2 ? 'amber' : 'blue') : end ? 'red' : '');
      }),
    );
  };
  return { scene, steps, show };
}
