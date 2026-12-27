// How an infection becomes indispensable: the share of amoebae that could no longer live without their bacteria.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { lost } from './model.mjs';

const [EARLY, LATE, END] = [80, 200, 260];

export function figure() {
  const scene = new Sheet(
    it`La quota delle amebe che non saprebbero più vivere senza batteri resta vicina a zero per cento generazioni, poi sale in fretta e dopo duecento è quasi completa`,
  );
  const at = plot(
    scene,
    { x: [0, END, it`generazioni dopo l’infezione`], y: [0, 1, it`amebe che dipendono dai batteri`] },
    {
      x: [0, 50, 100, 150, 200, 250].map(v => [v, whole(v)]),
      y: [0, 0.5, 1].map(v => [v, percent(v)]),
    },
  );
  const line = scene.wire(along(0, END, lost).map(at), 'curve blue');
  const cut = [EARLY, LATE].map((when, i) => [
    scene.wire([at([when, 0]), at([when, 1])], `curve dashed ${i ? 'red' : 'amber'}`),
    scene.ring(at([when, lost(when)]), 8, i ? 'red' : 'amber'),
  ]);
  const steps = [
    it`All’inizio un’ameba può fare a meno dei batteri che la abitano. Se ne possiede il prodotto può anche perdere il gene che lo fabbrica, e chi lo perde risparmia qualcosa.`,
    it`Chi togliesse i batteri dopo ${EARLY} generazioni guarirebbe la coltura. Dipende da loro soltanto il ${percent(lost(EARLY))} delle amebe.`,
    it`Dopo ${LATE} generazioni ne dipende il ${percent(lost(LATE))}. La stessa cura, applicata allora, le ucciderebbe quasi tutte.`,
  ];
  const show = (k, t) => {
    line.reveal(k ? 1 : t);
    cut.forEach((parts, i) => parts.forEach(part => part.fade(i < k - 1 ? 0.5 : i === k - 1 ? t : 0)));
  };
  return { scene, steps, show };
}
