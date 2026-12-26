// What a stable apparatus costs: attempts at random, attempts upon copies, and a class where nearly everything holds.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { CHANCE, COPIES, SPARSE, UNITS } from './measured.mjs';

const POWERS = [0, 1, 2, 3, 4];

export function figure() {
  const scene = new Sheet(
    it`I tentativi necessari per ottenere un apparato stabile, su scala logaritmica, contro il numero delle unità: a caso crescono sempre più in fretta fino a migliaia, per copie successive arrivano a qualche centinaio, con pochi collegamenti restano poco più di uno`,
  );
  const at = plot(
    scene,
    { x: [2, 11, it`unità dell’apparato`], y: [0, 4, it`tentativi necessari, in media`] },
    { x: [2, 4, 6, 8, 10].map(v => [v, whole(v)]), y: POWERS.map(p => [p, whole(10 ** p)]) },
  );
  const line = (values, colour) =>
    scene.wire(
      values.map((v, i) => at([UNITS[i], Math.log10(v)])),
      `curve ${colour}`,
    );
  const sparse = UNITS.map(() => 1 / SPARSE[8]);
  const lines = [line(CHANCE, 'red'), line(COPIES, 'teal'), line(sparse, 'amber')];
  scene.key(
    [0, 322],
    [
      ['red', it`a caso`],
      ['teal', it`per copie`],
      ['amber', it`pochi collegamenti`],
    ],
  );
  const steps = [
    it`Si provano apparati interi, uno dopo l’altro. Con quattro unità ne occorrono due o tre, con nove quasi trecento, con undici più di settemila.`,
    it`Si fanno dieci copie di un apparato, ciascuna con un collegamento cambiato, si conserva la migliore e si ricomincia. Fino a otto unità non vi è alcun vantaggio. A undici i tentativi sono circa quattrocento.`,
    it`Se ogni unità è collegata in media a una sola delle altre, più di quattro apparati su cinque sono stabili al primo tentativo, qualunque sia il numero delle unità.`,
  ];
  const show = (k, t) => lines.forEach((part, i) => part.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
