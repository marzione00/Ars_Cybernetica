// The same second wheel, turned more and more quickly: a return, a dance that dies away, a dance that grows.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { WANTED, strongest, voyage } from './model.mjs';

const [TIME, K] = [100, 25];
export const RUNS = [
  { q: 3, colour: 'blue' },
  { q: 15, colour: 'amber' },
  { q: 25, colour: 'red' },
].map(one => ({ ...one, list: voyage({ K, q: one.q }, TIME) }));

export function figure() {
  const scene = new Sheet(
    it`La velocità dopo l’arrivo del vento, con tre rapidità della seconda ruota: la prima riporta la macchina a sedici giri, la seconda dopo molte oscillazioni, la terza produce oscillazioni che crescono`,
  );
  const at = plot(
    scene,
    { x: [0, TIME, it`minuti`], y: [13, 19, it`velocità, in giri`] },
    {
      x: [0, 20, 40, 60, 80, 100].map(v => [v, whole(v)]),
      y: [13, 14, 15, 16, 17, 18, 19].map(v => [v, whole(v)]),
    },
  );
  scene.wire([at([0, WANTED]), at([TIME, WANTED])], 'track dashed');
  const lines = RUNS.map(({ colour, list }) =>
    scene.wire(
      list.map(({ t, v }) => at([t, Math.max(13, Math.min(19, v))])),
      `curve ${colour}`,
    ),
  );
  scene.key(
    [0, 330],
    RUNS.map(({ q, colour }) => [colour, it`rapidità della seconda ruota: ${q}`]),
  );
  const steps = [
    it`La seconda ruota gira adagio. La macchina ritrova i sedici giri in una ventina di minuti e vi rimane.`,
    it`Girando cinque volte più in fretta la ruota supera la posizione giusta prima che la macchina le abbia risposto, deve tornare indietro, e la supera di nuovo.`,
    it`Oltre ${number(strongest(K), 1)} ogni oscillazione è più ampia della precedente. Il regolatore è diventato la causa del moto che dovrebbe correggere.`,
  ];
  const show = (k, t) =>
    lines.forEach((line, i) => line.fade(i <= k ? (i < k ? 0.45 : 1) : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
