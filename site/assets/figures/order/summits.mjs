// How high a species climbs on a still landscape, against the number of links between its traits.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BOOK, SUMMITS } from './measured.mjs';

const at23 = SUMMITS.at(-1)[1];

export function figure() {
  const scene = new Sheet(
    it`L’altezza media delle cime raggiunte: sale da sessantasei a settantuno centesimi quando i legami passano da zero a quattro, poi scende verso sessantadue quando ogni carattere dipende da tutti gli altri`,
  );
  const at = plot(
    scene,
    { x: [0, 23, it`legami fra i caratteri`], y: [0.5, 0.75, it`altezza media della cima raggiunta`] },
    { x: [0, 4, 8, 12, 16, 20, 23].map(v => [v, whole(v)]), y: [0.5, 0.6, 0.7].map(v => [v, number(v, 1)]) },
  );
  const line = scene.wire(SUMMITS.map(at), 'curve blue');
  SUMMITS.forEach(point => scene.ring(at(point), 4, 'blue lit'));
  const book = BOOK.map(point => {
    const [x, y] = at(point);
    return scene.cell([x - 5, y - 5], [10, 10], '', 'amber');
  });
  scene.key(
    [0, 330],
    [
      ['blue', it`ventiquattro caratteri, calcolati qui`],
      ['amber', it`novantasei caratteri, dalla tabella di Kauffman`],
    ],
  );
  const steps = [
    it`Una combinazione a caso vale un mezzo. Senza legami una specie migliora ogni carattere per proprio conto, e raggiunge ${number(SUMMITS[0][1], 2)}. Pochi legami consentono di salire un poco di più.`,
    it`Aumentandoli ancora le cime si moltiplicano e si abbassano. Quando ogni carattere dipende da tutti gli altri la salita si ferma a ${number(at23, 2)}, e con un numero maggiore di caratteri scenderebbe verso un mezzo.`,
    it`I quadrati sono i valori della tabella di Kauffman, che descrive specie con più caratteri.`,
  ];
  const show = (k, t) => {
    line.reveal(k ? (k === 1 ? 0.3 + 0.7 * t : 1) : 0.3);
    book.forEach(one => one.fade(k === 2 ? t : 0));
  };
  return { scene, steps, show };
}
