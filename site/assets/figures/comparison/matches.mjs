// How many islands are still habitable at the end of the game «Coabitanti», played two hundred times without a reader for
// each kind of players. The matches take some seconds: here are their results, which tests/unit/game.test.mjs repeats.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Islands that have lasted, out of 200; the names are those of game/trials.mjs. */
export const LASTED = { selfish: 83, helpful: 152, harmful: 53, algae: 79, breathers: 191, prudent: 199 };
const MATCHES = 200;
const [LEFT, LONG, HIGH] = [290, 300, 30];

export function figure() {
  const scene = new Sheet(
    it`Sei barre: la parte delle isole ancora abitabili dopo quattordici turni, secondo i gusti delle quattro specie e secondo quante di loro si curano della temperatura comune`,
  );
  const rows = [
    ['selfish', 'amber', it`egoiste, gusti a caso`],
    ['helpful', 'blue', it`egoiste, gusti opposti all’effetto`],
    ['harmful', 'red', it`egoiste, gusti uguali all’effetto`],
    ['algae', 'teal', it`prudente soltanto Viridia`],
    ['breathers', 'teal', it`prudente soltanto Anhela`],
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
    it`Quattro specie egoiste, con preferenze tirate a sorte. Poco più di quattro isole su dieci sono ancora abitabili alla fine.`,
    it`Le stesse specie, ma ciascuna preferisce il clima opposto a quello che produce. Il proprio eccesso le nuoce e la rallenta, e si salvano tre isole su quattro.`,
    it`Ciascuna prospera nel clima che produce, e lo spinge oltre. Se ne salva una su quattro.`,
    it`Una sola specie si cura della temperatura di tutti. Se è Viridia, che raffredda, non cambia quasi nulla.`,
    it`Se è Anhela, che scalda, si salvano quasi tutte le isole. Anhela raccoglie meno punti di chiunque altro.`,
    it`Se lo fanno tutte e quattro, l’isola si salva quasi sempre.`,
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
