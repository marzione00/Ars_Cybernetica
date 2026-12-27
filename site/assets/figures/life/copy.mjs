// How a machine can make another equal to itself, according to von Neumann: its description is used twice, once as a set
// of orders and once as a thing to be copied.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDE, HIGH] = [150, 46];
const PARTS = [
  [it`costruttore`, 'blue'],
  [it`copiatore`, 'teal'],
  [it`direzione`, 'green'],
  [it`descrizione`, 'amber'],
];

export function figure() {
  const scene = new Sheet(
    it`Una macchina di quattro parti, costruttore, copiatore, direzione e descrizione, ne produce una uguale: il costruttore legge la descrizione e fabbrica le prime tre parti, il copiatore ricopia la descrizione senza interpretarla`,
  );
  const machine = left =>
    PARTS.map(([name, colour], i) => scene.cell([left, i * (HIGH + 8)], [WIDE, HIGH], name, colour));
  const [parent, child] = [machine(0), machine(400)];
  scene.text([WIDE / 2, -18], it`la macchina`);
  const born = scene.text([400 + WIDE / 2, -18], it`la copia`);
  const middle = i => i * (HIGH + 8) + HIGH / 2;
  const orders = [0, 1, 2].map(i => scene.arrow([WIDE + 8, middle(3) - 8], [392, middle(i)], 'arrow blue'));
  const copied = scene.arrow([WIDE + 8, middle(3) + 6], [392, middle(3) + 6], 'arrow teal');
  const steps = [
    it`La macchina contiene la propria descrizione, scritta in un ordine che il costruttore sa eseguire.`,
    it`La direzione consegna la descrizione al costruttore. Questi la interpreta, e fabbrica un costruttore, un copiatore e una direzione. Alla copia manca ancora la descrizione, e senza di essa non potrebbe riprodursi.`,
    it`La direzione consegna allora la stessa descrizione al copiatore, che la ricopia senza leggerne il significato. Ora la copia è completa, e può fare altrettanto.`,
  ];
  const show = (k, t) => {
    parent.forEach(part => part.fade(1));
    child.forEach((part, i) =>
      part.fade(i < 3 ? (k ? (k === 1 ? Math.min(1, Math.max(0, 3 * t - i)) : 1) : 0) : k > 1 ? t : 0),
    );
    orders.forEach((arrow, i) => arrow.fade(k === 1 && 3 * t > i ? 1 : 0));
    copied.fade(k > 1 ? t : 0);
    born.fade(k ? 1 : 0);
  };
  return { scene, steps, show };
}
