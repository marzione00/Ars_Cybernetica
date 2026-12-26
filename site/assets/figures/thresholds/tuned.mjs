// How well a climate follows the rhythm, against the strength of the disorder: too little and too much are both bad.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** Noise → the excess of the time spent on the side of the rhythm: means of four hundred periods. */
export const FOLLOWED = [
  [0, 0],
  [0.2, 0],
  [0.25, 0],
  [0.3, 0.04],
  [0.35, 0.12],
  [0.4, 0.26],
  [0.5, 0.44],
  [0.6, 0.48],
  [0.8, 0.36],
  [1, 0.25],
];

export function figure() {
  const scene = new Sheet(
    it`L’accordo fra il clima e il ritmo contro l’intensità del disordine: nullo finché il disordine è debole, massimo a un’intensità intermedia, poi decrescente`,
  );
  const at = plot(
    scene,
    { x: [0, 1, it`intensità del disordine`], y: [0, 0.6, it`accordo con il ritmo`] },
    {
      x: [0, 0.2, 0.4, 0.6, 0.8, 1].map(v => [v, number(v, 1)]),
      y: [0, 0.2, 0.4, 0.6].map(v => [v, percent(v)]),
    },
  );
  const line = scene.wire(FOLLOWED.map(at), 'curve blue');
  FOLLOWED.forEach(point => scene.ring(at(point), 4, 'blue lit'));
  const steps = [
    it`Con poco disordine il clima resta nella propria valle, e il ritmo non lascia traccia.`,
    it`Con una quantità intermedia i passaggi avvengono per lo più al momento giusto. Aumentandola ancora avvengono in ogni momento, e il ritmo si perde.`,
  ];
  const show = (k, t) => line.reveal(k ? 0.3 + 0.7 * t : 0.3 * t);
  return { scene, steps, show };
}
