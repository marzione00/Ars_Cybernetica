// How many islands are still habitable at the end of the game «Coabitanti», played five hundred times without a reader for
// each kind of players. The matches take some seconds: here are their results, which tests/unit/matches.test.mjs repeats.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Islands that have lasted, among MATCHES. */
export const LASTED = { selfish: 278, helpful: 372, harmful: 58, viridia: 282, anhela: 358, prudent: 436 };
export const MATCHES = 500;
const [LEFT, LONG, HIGH] = [290, 300, 30];

export function figure() {
  const scene = new Sheet(
    it`Sei barre: la parte delle isole ancora abitabili dopo dodici turni, secondo i gusti delle sei specie e secondo quante di loro si curano della temperatura comune`,
  );
  const rows = [
    ['selfish', 'amber', it`egoiste, gusti a caso`],
    ['helpful', 'blue', it`egoiste, gusti opposti all’effetto`],
    ['harmful', 'red', it`egoiste, gusti uguali all’effetto`],
    ['viridia', 'teal', it`prudente soltanto Viridia`],
    ['anhela', 'teal', it`prudente soltanto Anhela`],
    ['prudent', 'teal', it`prudenti tutte`],
  ].map(([name, colour, text], i) => {
    const y = i * (HIGH + 14);
    const share = LASTED[name] / MATCHES;
    scene.text([LEFT - 12, y + 20], text, 'end');
    const bar = scene.tile([[LEFT, y]], colour);
    const value = scene.text([LEFT + LONG * share + 10, y + 20], percent(share), 'start strong');
    return { y, share, bar, value };
  });
  scene.wire(
    [
      [LEFT, -8],
      [LEFT, rows.length * (HIGH + 14)],
    ],
    'axis',
  );
  const steps = [
    it`Sei specie egoiste, con preferenze tirate a sorte. Poco più di metà delle isole sono ancora abitabili alla fine.`,
    it`Le stesse specie, ma ciascuna preferisce il clima opposto a quello che produce. Il proprio eccesso le nuoce e la rallenta, e si salvano quasi tre isole su quattro.`,
    it`Ciascuna prospera nel clima che produce, e lo spinge oltre. Se ne salvano dodici su cento.`,
    it`Una sola specie si cura della temperatura di tutti. Se è Viridia, che raffredda, non cambia quasi nulla.`,
    it`Se è Anhela, che scalda, si salvano settantadue isole su cento. Anhela ne trae vantaggio, e le altre il doppio.`,
    it`Se lo fanno tutte e sei, si salvano quasi nove isole su dieci.`,
  ];
  const show = (k, t) =>
    rows.forEach(({ y, share, bar, value }, i) => {
      const wide = LONG * share * (i < k ? 1 : i === k ? t : 0);
      bar
        .draw([
          [LEFT, y],
          [LEFT + wide, y],
          [LEFT + wide, y + HIGH],
          [LEFT, y + HIGH],
        ])
        .fade(i <= k ? 1 : 0);
      value.fade(i < k ? 1 : i === k ? t : 0);
    });
  return { scene, steps, show };
}
