// How many of 1,585 genera of mammals are left after so many million years: the curve that fits the count of Van Valen,
// and the two that would be seen if age were of help or of harm.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const GENERA = 1585;
export const LIFE = 4.41; // mean duration of a genus, in millions of years
export const END = 20;
export const left = t => GENERA * Math.exp(-t / LIFE);
/** With the same mean life at the beginning: the hazard falls, or grows, with the age. */
const wiser = t => GENERA * (1 + t / (2 * LIFE)) ** -2;
const older = t => GENERA * Math.exp(-(t / LIFE) - (t / 11) ** 2);

export function figure() {
  const scene = new Sheet(
    it`Il numero dei generi di mammiferi superstiti su una scala logaritmica: diminuisce lungo una retta, mentre si incurverebbe verso l’alto se l’età giovasse e verso il basso se nuocesse`,
  );
  const logs = value => Math.log10(value);
  const at = plot(
    scene,
    { x: [0, END, it`milioni di anni dalla comparsa`], y: [0, 3.4, it`generi superstiti`] },
    {
      x: [0, 5, 10, 15, 20].map(v => [v, whole(v)]),
      y: [1, 10, 100, 1000].map(v => [logs(v), whole(v)]),
    },
  );
  const curve = (f, name) =>
    scene.wire(
      along(0, END, t => logs(f(t)))
        .filter(([, y]) => y >= 0)
        .map(at),
      name,
    );
  const lines = [curve(left, 'curve blue'), curve(wiser, 'curve teal'), curve(older, 'curve amber')];
  const mark = scene.ring([0, 0], 8, 'lit');
  scene.key(
    [0, 330],
    [
      ['blue', it`la curva che approssima il conto`],
      ['teal', it`se l’età giovasse`],
      ['amber', it`se l’età nuocesse`],
    ],
  );
  const half = LIFE * Math.log(2);
  const steps = [
    it`Van Valen contò ${whole(GENERA)} generi di mammiferi e chiese quanti fossero ancora presenti dopo un certo tempo dalla comparsa. Dopo ${number(half, 1)} milioni di anni ne restava la metà.`,
    it`Trascorso lo stesso intervallo la metà si era dimezzata di nuovo. Su una scala logaritmica il numero segue una retta, e dalla pendenza si ricava la probabilità di estinguersi in un milione di anni, circa ${whole(Math.round(100 * (1 - Math.exp(-1 / LIFE))))} su cento.`,
    it`Se i generi più antichi fossero stati i meglio adattati la curva si sarebbe appiattita con il tempo.`,
    it`Se fossero invecchiati come gli individui sarebbe scesa sempre più rapidamente. La retta indica che l’età non recava vantaggio né danno.`,
  ];
  const show = (k, t) => {
    lines[1].fade(k === 2 ? t : k > 2 ? 1 : 0);
    lines[2].fade(k === 3 ? t : 0);
    const age = k ? half * (1 + Math.min(1, k === 1 ? t : 1)) : half * t;
    mark.shift(at([age, logs(left(age))]));
  };
  return { scene, steps, show };
}
