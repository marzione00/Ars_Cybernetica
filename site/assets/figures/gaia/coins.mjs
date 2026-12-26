// The argument of Berner and Caldeira: how likely it is that nothing has gone wrong, if every time it was a matter of luck.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Millions of years in which a deficit of one quarter would empty the air and the sea of carbon. */
export const EMPTYING = 0.4 / 0.25;
/** The powers of ten of the probability of never failing, when every time the odds are even. */
export const powers = millions => (millions / EMPTYING) * Math.log10(0.5);

export function figure() {
  const scene = new Sheet(
    it`La probabilità di non fallire mai, su scala logaritmica, contro i milioni di anni trascorsi: una retta che scende da uno a meno di un miliardesimo di miliardesimo in cento milioni di anni`,
  );
  const at = plot(
    scene,
    { x: [0, 100, it`milioni di anni`], y: [-20, 0, it`probabilità di non avere mai fallito`] },
    {
      x: [0, 20, 40, 60, 80, 100].map(v => [v, whole(v)]),
      y: [0, -5, -10, -15, -20].map(v => [v, v ? `10⁻${{ 5: '⁵', 10: '¹⁰', 15: '¹⁵', 20: '²⁰' }[-v]}` : '1']),
    },
  );
  const line = scene.wire([at([0, 0]), at([100, powers(100)])], 'curve blue');
  const mark = scene.ring([0, 0], 8, 'amber lit');
  const steps = [
    it`Se le uscite di carbonio superassero di un quarto le entrate, l’aria e il mare ne resterebbero privi in ${number(EMPTYING, 1)} milioni di anni. Ogni volta la sorte decide, con probabilità uguali.`,
    it`In dieci milioni di anni le occasioni sono sei, e la probabilità di superarle tutte è una su ${whole(2 ** 6)}.`,
    it`In cento milioni di anni è circa una su sei miliardi di miliardi. La vita dura da tre miliardi di anni.`,
  ];
  const ENDS = [0, 10, 100];
  const show = (k, t) => {
    const from = ENDS[Math.max(0, k - 1)];
    const now = from + (ENDS[k] - from) * t;
    line.reveal(now / 100);
    mark.shift(at([now, powers(now)]));
  };
  return { scene, steps, show };
}
