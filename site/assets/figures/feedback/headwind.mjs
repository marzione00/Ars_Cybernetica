// The speed of the engine after the wind has risen, with governors of different strength.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { WANTED, WIND, offset, voyage } from './model.mjs';

const TIME = 60;
const RUNS = [
  { K: 0, colour: 'red' },
  { K: 25, colour: 'amber' },
  { K: 100, colour: 'blue' },
];

export function figure() {
  const scene = new Sheet(
    it`La velocità della macchina quando si leva un vento secco: senza regolatore scende a tredici giri, con un regolatore debole a poco più di quindici, con uno forte quasi a sedici, dopo alcune oscillazioni`,
  );
  const at = plot(
    scene,
    { x: [0, TIME, it`minuti`], y: [12.5, 16.5, it`velocità, in giri`] },
    {
      x: [0, 10, 20, 30, 40, 50, 60].map(v => [v, whole(v)]),
      y: [13, 14, 15, 16].map(v => [v, whole(v)]),
    },
  );
  scene.wire([at([0, WANTED]), at([TIME, WANTED])], 'track dashed');
  const lines = RUNS.map(({ K, colour }) =>
    scene.wire(
      voyage({ K }, TIME).map(({ t, v }) => at([t, v])),
      `curve ${colour}`,
    ),
  );
  scene.key(
    [0, 330],
    RUNS.map(({ K, colour }) => [colour, K ? it`forza del regolatore: ${K}` : it`nessun regolatore`]),
  );
  const steps = [
    it`Al decimo minuto si leva un vento che toglie alla macchina ${WIND} giri. Con la valvola ferma la velocità scende a ${number(WANTED - offset(0), 0)} giri in una ventina di minuti.`,
    it`Un regolatore aggiunge 25 parti di vapore per ogni giro perduto. La velocità si ferma a ${number(WANTED - offset(25), 1)} giri, e lo scarto è cinque volte minore.`,
    it`Con una forza di 100 lo scarto scende a ${number(offset(100), 2)} giri. La macchina impiega meno tempo, e oscilla prima di fermarsi.`,
  ];
  const show = (k, t) => lines.forEach((line, i) => line.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
  return { scene, steps, show };
}
