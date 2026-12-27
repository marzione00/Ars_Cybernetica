// The history of the cell with a nucleus as a tree whose branches meet again.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** A smooth way between two points of the drawing. */
const bend = ([x0, y0], [x1, y1]) =>
  Array.from({ length: 21 }, (_, i) => {
    const share = i / 20;
    const eased = share * share * (3 - 2 * share);
    return [x0 + (x1 - x0) * eased, y0 + (y1 - y0) * share];
  });

export function figure() {
  const scene = new Sheet(
    it`Un albero che cresce dal basso: dai batteri si staccano due rami, quello che respira ossigeno e quello delle alghe azzurre, che entrano uno dopo l’altro nel ramo della cellula con nucleo; un terzo ingresso, quello del flagello, è tratteggiato`,
  );
  const trunk = [
    scene.wire(bend([280, 330], [150, 230]), 'curve'),
    scene.wire(bend([280, 330], [420, 230]), 'curve'),
    scene.wire(
      [
        [150, 230],
        [150, 0],
      ],
      'curve',
    ),
    scene.wire(
      [
        [420, 230],
        [420, 0],
      ],
      'curve teal',
    ),
  ];
  const ends = [
    scene.text([150, -14], it`batteri`),
    scene.text([420, -14], it`animali e funghi`),
    scene.text([280, 354], it`origine comune`, 'quiet'),
  ];
  const first = [
    scene.wire(bend([150, 210], [416, 140]), 'curve red'),
    scene.ring([420, 140], 9, 'red'),
    scene.text([276, 160], it`respira ossigeno`, 'quiet'),
  ];
  const second = [
    scene.wire(bend([150, 130], [556, 58]), 'curve blue'),
    scene.wire(bend([420, 122], [560, 70]), 'curve teal'),
    scene.wire(
      [
        [560, 64],
        [560, 0],
      ],
      'curve teal',
    ),
    scene.ring([560, 62], 9, 'blue'),
    scene.text([560, -14], it`piante e alghe`),
    scene.text([262, 84], it`cattura la luce`, 'quiet'),
  ];
  const third = [
    scene.wire(bend([150, 226], [414, 184]), 'curve dashed amber'),
    scene.text([292, 230], it`flagello: non confermato`, 'quiet'),
  ];
  const steps = [
    it`Un albero ordinario si divide e basta. La cellula con nucleo ne era un ramo fra gli altri, e la sua complessità si spiegava con un lungo accumulo di piccole variazioni.`,
    it`Nella ricostruzione di Margulis due rami si riuniscono. Un batterio capace di respirare ossigeno entra in un’altra cellula e vi resta. I suoi discendenti sono i mitocondri.`,
    it`Più tardi una di quelle cellule trattiene anche un’alga azzurra. I discendenti di questa sono i cloroplasti, e la linea che ne deriva comprende tutte le piante.`,
    it`Margulis sosteneva un terzo ingresso, dal quale sarebbe venuto il flagello. Le prove non sono arrivate, e la linea resta tratteggiata.`,
  ];
  const show = (k, t) => {
    trunk.forEach(part => part.fade(1));
    ends.forEach(part => part.fade(1));
    [first, second, third].forEach((parts, i) =>
      parts.forEach(part => {
        part.fade(i < k - 1 ? 1 : i === k - 1 ? t : 0);
        if (i < 2) part.reveal?.(i === k - 1 ? t : 1);
      }),
    );
  };
  return { scene, steps, show };
}
