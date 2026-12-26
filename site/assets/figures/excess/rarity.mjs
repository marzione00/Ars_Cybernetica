// How many alarms are true when what is looked for is rare: the reckoning of Axelsson, with two intrusions among a
// hundred thousand events a day and a system that misses none.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [EVENTS, INTRUSIONS] = [1e5, 2];
/** The share of true alarms, when a rate of the harmless events is taken for an intrusion. */
export const trust = (wrong, found = 1) =>
  (found * INTRUSIONS) / (found * INTRUSIONS + wrong * (EVENTS - INTRUSIONS));
const MARKS = [1e-6, 1e-5, 1e-4, 1e-3, 1e-2];

export function figure() {
  const scene = new Sheet(
    it`La quota di allarmi fondati scende dal novantacinque per cento quasi a zero quando gli errori passano da uno su un milione a uno su cento`,
  );
  const at = plot(
    scene,
    { x: [-6, -2, it`eventi innocui segnalati, uno su`], y: [0, 1, it`allarmi fondati`] },
    {
      x: MARKS.map(rate => [Math.log10(rate), whole(Math.round(1 / rate))]),
      y: [0, 0.5, 1].map(v => [v, percent(v, 0)]),
    },
  );
  scene.wire(along(-6, -2, x => trust(10 ** x)).map(at), 'curve amber');
  for (const rate of MARKS) {
    const [x, y] = at([Math.log10(rate), trust(rate)]);
    scene.ring([x, y], 5, 'amber');
    scene.text([x + 9, y - 10], percent(trust(rate), trust(rate) < 0.01 ? 1 : 0), 'start quiet');
  }
  return { scene };
}
