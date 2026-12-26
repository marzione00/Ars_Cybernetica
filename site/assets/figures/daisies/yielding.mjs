// Daisies that adapt to the temperature as it is: they live longer, and regulate nothing.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { bare, follow } from './model.mjs';

export const QUICKNESS = [0, 0.01, 0.05];
const HUES = ['blue', 'amber', 'red'];

export function figure() {
  const scene = new Sheet(
    it`La temperatura del pianeta mentre la stella si scalda, con margherite che non cambiano, che si adattano lentamente e che si adattano in fretta: nei primi due casi rimane vicina ai venti gradi, nel terzo sale fino a novanta`,
  );
  const at = plot(
    scene,
    { x: [0.8, 1.6, it`luce della stella`], y: [0, 95, it`temperatura del pianeta, in gradi`] },
    {
      x: [0.8, 1, 1.2, 1.4, 1.6].map(v => [v, number(v, 1)]),
      y: [0, 20, 40, 60, 80].map(v => [v, whole(v)]),
    },
  );
  scene.wire(along(0.8, 1.6, bare).map(at), 'track dashed');
  const lines = QUICKNESS.map((quickness, i) => scene.wire(follow(quickness).map(at), `curve ${HUES[i]}`));
  scene.key(
    [0, 330],
    [
      ['blue', it`margherite che non cambiano`],
      ['amber', it`adattamento lento`],
      ['red', it`adattamento rapido`],
    ],
  );
  const steps = [
    it`Le margherite di Watson e Lovelock preferiscono sempre la medesima temperatura. Finché possono la mantengono, e scompaiono quando la stella è troppo forte.`,
    it`Se la preferenza si sposta lentamente verso la temperatura presente, la regolazione conserva quasi tutta la sua forza, e i fiori sopravvivono più a lungo.`,
    it`Se si sposta in fretta i fiori non hanno più motivo di opporsi. Prevalgono quelli scuri, e il pianeta diventa più caldo di quanto sarebbe senza vita. I fiori vi stanno benissimo.`,
  ];
  const show = (k, t) =>
    lines.forEach((line, i) => line.fade(i === k ? 1 : i < k ? 0.45 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
