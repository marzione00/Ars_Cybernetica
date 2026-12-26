// The assumption on which everything rests: a daisy changes its own temperature more than that of the planet.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { bare, degreesOf, settle } from './model.mjs';

const HUES = { 20: 'blue', 0: 'amber', [-20]: 'red' };
export const CASES = [20, 0, -20];

export function figure() {
  const scene = new Sheet(
    it`La temperatura del pianeta contro la luce in tre casi: regolata quando ogni fiore raffredda o scalda soprattutto sé stesso, identica a quella di un pianeta nudo quando l’effetto è uguale per tutti, spinta verso gli estremi quando l’effetto locale ha il segno opposto`,
  );
  const at = plot(
    scene,
    { x: [0.7, 1.3, it`luce della stella`], y: [0, 50, it`temperatura del pianeta, in gradi`] },
    {
      x: [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3].map(v => [v, number(v, 1)]),
      y: [0, 10, 20, 30, 40, 50].map(v => [v, whole(v)]),
    },
  );
  scene.wire(along(0.7, 1.3, bare).map(at), 'track dashed');
  const lines = CASES.map(local =>
    scene.wire(
      along(0.7, 1.3, light => degreesOf(light, settle(light, { local })), 48).map(at),
      `curve ${HUES[local]}`,
    ),
  );
  scene.key(
    [0, 330],
    [
      ['blue', it`il fiore bianco è più fresco del pianeta`],
      ['amber', it`tutti i fiori hanno la stessa temperatura`],
      ['red', it`il fiore bianco è più caldo del pianeta`],
    ],
  );
  const steps = [
    it`Il fiore bianco rinfresca sé stesso, e in misura minore il pianeta. Ciò che conviene a lui conviene a tutti.`,
    it`Se la freschezza si distribuisse subito su tutto il pianeta, i fiori bianchi e quelli scuri crescerebbero allo stesso modo. Nessuno prevarrebbe, e la temperatura seguirebbe la stella.`,
    it`Se un fiore bianco scaldasse sé stesso mentre rinfresca il pianeta, la stessa concorrenza spingerebbe la temperatura verso i limiti della vita, e ve la terrebbe.`,
  ];
  const show = (k, t) =>
    lines.forEach((line, i) => line.fade(i === k ? 1 : i < k ? 0.45 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
