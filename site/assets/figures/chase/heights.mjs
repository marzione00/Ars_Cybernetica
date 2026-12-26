// The mean fitness of two species that run, against the weight of each one on the other: the formula of the chapter,
// a thousand races for each point, and the values of Kauffman.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BOOK, HEIGHTS } from './measured.mjs';
import { height } from './model.mjs';

const HUES = { 2: 'red', 8: 'amber', 16: 'blue' };
const LINKS = Object.keys(HUES);

export function figure() {
  const scene = new Sheet(
    it`L’adattamento medio di due specie in corsa diminuisce al crescere di C, da circa sei decimi verso un mezzo, ed è più alto quando K è maggiore; i punti delle simulazioni cadono sulle curve calcolate`,
  );
  const at = plot(
    scene,
    { x: [4, 24, it`C, caratteri dell’altra specie`], y: [0.5, 0.68, it`adattamento medio`] },
    {
      x: [4, 8, 12, 16, 20, 24].map(v => [v, whole(v)]),
      y: [0.5, 0.55, 0.6, 0.65].map(v => [v, number(v, 2)]),
    },
  );
  const parts = LINKS.map(K => [
    scene.wire(along(4, 24, C => 0.5 + height(Number(K), C), 60).map(at), `curve ${HUES[K]}`),
    ...HEIGHTS[K].map(point => scene.ring(at(point), 5, `${HUES[K]} lit`)),
  ]);
  const book = LINKS.map(K =>
    BOOK[K].map(point => {
      const [x, y] = at(point);
      return scene.cell([x - 5, y - 5], [10, 10], '', HUES[K]);
    }),
  );
  scene.key(
    [0, 330],
    LINKS.map(K => [HUES[K], it`K = ${K}`]),
  );
  const near = K => number(HEIGHTS[K].find(([C]) => C === 20)[1], 3);
  const steps = [
    it`Con K = 2 l’adattamento medio scende da ${number(HEIGHTS[2][0][1], 3)} a ${near(2)} quando C passa da quattro a venti. La curva è la formula del riquadro, ogni punto la media di circa mille corse.`,
    it`Con K = 8 la curva è più alta, e con C = 20 vale ${near(8)}.`,
    it`Con K = 16 vale ${near(16)}. Chi ha più legami al proprio interno corre a una quota maggiore quando l’avversario pesa molto. Con C piccolo la formula sovrastima, perché una corsa così lenta non ha raggiunto il proprio regime in 250 generazioni.`,
    it`I quadrati sono i valori letti da Kauffman nelle proprie simulazioni. Superano i nostri di circa due centesimi, e dipendono da K e da C allo stesso modo.`,
  ];
  const show = (k, t) => {
    parts.forEach((list, i) => list.forEach(part => part.fade(i < k ? 1 : i === k ? t : 0)));
    book.flat().forEach(part => part.fade(k === 3 ? t : 0));
  };
  return { scene, steps, show };
}
