// The same planets begun again a hundred times: pure chance, pure mechanism, and a mixture of the two.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { LASTING } from './measured.mjs';

const MECHANISM = [0.93, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.07];
const CASES = [LASTING.chance, MECHANISM, LASTING.mixed];
const HUES = ['amber', 'teal', 'blue'];

export function figure() {
  const scene = new Sheet(
    it`Quante volte su cento un pianeta rimane abitabile, in tre casi con lo stesso successo complessivo: con la sola fortuna quasi tutti riescono poche volte, con il solo meccanismo alcuni riescono sempre e gli altri mai, con entrambi si trovano tutti i gradi intermedi`,
  );
  const at = plot(
    scene,
    {
      x: [0, 11, it`volte in cui il pianeta è rimasto abitabile, su cento`],
      y: [0, 1, it`quota dei pianeti`],
    },
    {
      x: ['0', '10', '20', '30', '40', '50', '60', '70', '80', '90', '100'].map((text, i) => [i + 0.5, text]),
      y: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v)]),
    },
  );
  const [, foot] = at([0, 0]);
  const sets = CASES.map((shares, k) =>
    shares.map((share, i) => {
      const [x, y] = at([i, Math.max(share, 0)]);
      return share > 0 ? scene.cell([x + 6, y - 1], [38, foot - y + 1], '', HUES[k]) : null;
    }),
  );
  const steps = [
    it`Soltanto la fortuna. Tutti i pianeti sono uguali, e ognuno rimane abitabile circa sette volte su cento. Nessuno riesce sempre, e quasi nessuno fallisce sempre.`,
    it`Soltanto il meccanismo. Sette pianeti su cento hanno le retroazioni giuste e riescono sempre. Gli altri falliscono sempre.`,
    it`Retroazioni a caso e accidenti. Oltre metà dei pianeti fallisce sempre, e fra gli altri il successo va da una volta su cento a quasi sempre. La quota complessiva è ancora di sette storie su cento.`,
  ];
  const show = (k, t) => sets.forEach((bars, i) => bars.forEach(bar => bar?.fade(i === k ? (k ? t : 1) : 0)));
  return { scene, steps, show };
}
