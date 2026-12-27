// The gun of Gosper: thirty-six places that never stop, and send out a glider every thirty generations.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch, follow } from './patch.mjs';

const [WIDE, HIGH, SIZE] = [64, 36, 10];
const LONG = [0, 30, 60, 180];

export function figure() {
  const scene = new Sheet(
    it`Il cannone di Gosper su un reticolo quadrato: due gruppi di caselle si muovono avanti e indietro, e ogni trenta generazioni ne esce un aliante che si allontana in diagonale`,
  );
  const patch = new Patch(scene, { wide: WIDE, high: HIGH, size: SIZE });
  const at = follow('square', 'gun', { side: 200, point: [60, 60], corner: [40, 54] });
  const count = scene.text([0, -14], '', 'start quiet');
  const steps = [
    it`La figura che Gosper inviò a Gardner nel novembre del 1970. Occupa 36 caselle.`,
    it`Dopo trenta generazioni ritorna uguale, e in basso è comparso un aliante. Le caselle occupate sono 41.`,
    it`Dopo sessanta gli alianti sono due. A ogni giro se ne aggiunge uno, e il primo non torna indietro.`,
    it`Dopo ${whole(LONG[3])} generazioni gli alianti partiti sono sei, tutti alla stessa distanza, e i primi sono già usciti dal disegno. Su un reticolo senza confini la fila si allungherebbe per sempre.`,
  ];
  const show = (k, t) => {
    const from = k ? LONG[k - 1] : 0;
    const now = Math.round(from + (LONG[k] - from) * t);
    patch.fill(at(now), 'blue');
    count.write(it`generazione ${whole(now)} · caselle occupate ${whole(at(now).length)}`);
  };
  return { scene, steps, show };
}
