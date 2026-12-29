// The plants of Surtsey, an island born from the sea near Iceland in 1963: few for twenty years, many after the gulls
// arrived, fewer since the sea has been taking it back (Magnússon and others, 2014).
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { measured, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Years and species of plants with vessels, as they are given in the reports. */
export const COUNTS = [
  [1965, 1],
  [1974, 10],
  [1984, 12],
  [2007, 64],
  [2013, 59],
];
const GULLS = 1985;

export function figure() {
  const scene = new Sheet(
    it`Le specie di piante di Surtsey: dieci nel 1974, dodici nel 1984, sessantaquattro nel 2007, cinquantanove nel 2013; dal 1985 vi nidifica una colonia di gabbiani`,
  );
  const at = plot(
    scene,
    { x: [1963, 2015, it`anno`], y: [0, 70, it`specie di piante`] },
    {
      x: [1965, 1975, 1985, 1995, 2005, 2015].map(v => [v, String(v)]),
      y: [0, 10, 20, 30, 40, 50, 60, 70].map(v => [v, whole(v)]),
    },
  );
  const parts = [COUNTS.slice(0, 3), COUNTS.slice(2, 4), COUNTS.slice(3)].map((list, i) =>
    measured(scene, list.map(at), ['amber', 'green', 'red'][i]),
  );
  const gulls = [
    scene.wire([at([GULLS, 0]), at([GULLS, 70])], 'curve blue dashed'),
    scene.text([at([GULLS, 0])[0] + 10, 22], it`arrivano i gabbiani`, 'start'),
  ];
  const steps = [
    it`La prima pianta, portata dal mare, fu trovata nel 1965. Nel 1974 se ne erano insediate dieci specie, e nei dieci anni seguenti soltanto altre due.`,
    it`Nel 1985 una colonia di gabbiani cominciò a nidificarvi. Con il guano arrivò l’azoto, con gli uccelli arrivarono i semi, e nel 2007 le specie presenti erano ${whole(COUNTS[3][1])}.`,
    it`Da allora sono diminuite. Le onde hanno dimezzato l’isola, e vicino ai nidi poche erbe rigogliose tolgono la luce alle altre piante.`,
  ];
  const show = (k, t) => {
    parts.forEach(([line, ...rings], i) => {
      line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1);
      rings.forEach((ring, j) => ring.fade(i < k || (i === k && t >= j / (rings.length - 1) - 0.01) ? 1 : 0));
    });
    gulls.forEach(part => part.fade(k ? 1 : 0));
  };
  return { scene, steps, show };
}
