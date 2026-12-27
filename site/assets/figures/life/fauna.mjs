// Four forms side by side, generation after generation: one that stays, one that beats, one with a longer period, one that
// walks away.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch, follow } from './patch.mjs';

const [WIDE, SIZE, GAP] = [15, 11, 12];
const LONG = [0, 1, 8, 24]; // generations at each moment

export function figure() {
  const scene = new Sheet(
    it`Quattro riquadri: il blocco, che non cambia; il lampeggiatore, che si ripete ogni due generazioni; il pulsar, che si ripete ogni tre; l’aliante, che ogni quattro ritorna uguale una casella più in là`,
  );
  const kinds = [
    ['block', it`blocco`, 'teal', [30, 30]],
    ['blinker', it`lampeggiatore`, 'blue', [30, 30]],
    ['pulsar', it`pulsar`, 'amber', [30, 30]],
    ['glider', it`aliante`, 'red', [26, 26]],
  ].map(([name, title, colour, point], i) => {
    const left = i * (WIDE * SIZE + GAP);
    const patch = new Patch(scene, { wide: WIDE, high: WIDE, size: SIZE, corner: [left, 0] });
    scene.text([left + (WIDE * SIZE) / 2, WIDE * SIZE + 24], title);
    return { patch, colour, at: follow('square', name, { point, corner: [23, 23] }) };
  });
  const count = scene.text([(4 * WIDE * SIZE + 3 * GAP) / 2, -16], '', 'quiet');
  const steps = [
    it`Quattro forme che si incontrano spesso. Nessuna è scritta nella regola, che parla soltanto di vicini.`,
    it`Dopo una generazione il blocco è rimasto com’era e il lampeggiatore si è girato. Le altre due hanno cambiato aspetto.`,
    it`Dopo otto generazioni il lampeggiatore ha compiuto quattro giri. L’aliante ne ha compiuti due, e si trova due caselle più in basso e più a destra.`,
    it`Dopo ventiquattro generazioni il pulsar si è ripetuto otto volte. L’aliante ha percorso sei caselle in diagonale, e nessuna delle caselle di partenza ne fa più parte.`,
  ];
  const show = (k, t) => {
    const from = k ? LONG[k - 1] : 0;
    const now = Math.round(from + (LONG[k] - from) * t);
    for (const { patch, colour, at } of kinds) patch.fill(at(now), colour);
    count.write(it`generazione ${whole(now)}`);
  };
  return { scene, steps, show };
}
