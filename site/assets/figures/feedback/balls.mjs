// The governor of Watt: the balls rise with the speed and close the valve, fall when the engine slows down and open it.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { WANTED, WIND, offset } from './model.mjs';

const K = 25;
const [X, TOP, ARM] = [150, 20, 130];
/** Each moment: the wind, the speed and the steam. */
export const MOMENTS = [
  { wind: 0, speed: WANTED, steam: 100 },
  { wind: WIND, speed: 14.2, steam: 100 },
  { wind: WIND, speed: WANTED - offset(K), steam: 100 + K * offset(K) },
  { wind: 0, speed: 16.8, steam: 100 + K * offset(K) },
  { wind: 0, speed: WANTED, steam: 100 },
];

export function figure() {
  const scene = new Sheet(
    it`Un’asta che gira con la macchina porta due sfere su due bracci; quando la velocità diminuisce le sfere scendono, il manicotto scende con esse e la valvola del vapore si apre`,
  );
  scene.wire(
    [
      [X, TOP],
      [X, 250],
    ],
    'curve',
  );
  scene.room([0, 0], [560, 270]);
  const arms = [-1, 1].map(() => scene.wire([[X, TOP]], 'curve blue'));
  const links = [-1, 1].map(() => scene.wire([[X, TOP]], 'track'));
  const balls = [-1, 1].map(() => scene.ring([0, 0], 15, 'blue lit'));
  const sleeve = scene.cell([X - 16, 0], [32, 14], '', 'amber');
  const rod = scene.wire([[X, TOP]], 'curve amber');
  // The valve: a pipe and a plate that turns in it.
  for (const y of [176, 224])
    scene.wire(
      [
        [300, y],
        [540, y],
      ],
      'curve red',
    );
  const plate = scene.wire([[420, 200]], 'curve amber');
  scene.text([310, 250], it`vapore`, 'start quiet');
  const said = [
    scene.text([310, 40], '', 'start'),
    scene.text([310, 66], '', 'start'),
    scene.text([310, 92], '', 'start'),
  ];
  const steps = [
    it`La macchina gira alla velocità voluta. Le sfere si trovano all’altezza alla quale la valvola lascia passare il vapore ordinario.`,
    it`Si leva un vento secco, e la macchina rallenta. Le sfere girano più adagio e scendono.`,
    it`Il manicotto che scende con le sfere apre la valvola. Con più vapore la macchina riprende quasi tutta la velocità perduta, e si stabilizza a ${number(MOMENTS[2].speed, 1)} giri.`,
    it`Il vento cade. La valvola è ancora aperta, la macchina accelera e le sfere salgono.`,
    it`Salendo chiudono la valvola, e ogni grandezza ritorna al valore iniziale. Nessuno ha dato un ordine.`,
  ];
  const show = (k, t) => {
    const [from, to] = [MOMENTS[Math.max(0, k - 1)], MOMENTS[k]];
    const [speed, steam] = ['speed', 'steam'].map(name => mix(from[name], to[name], t));
    const angle = 0.72 + 0.16 * (speed - WANTED);
    const low = [ARM * Math.cos(angle), ARM * Math.sin(angle)];
    const joint = low.map(v => v * 0.72);
    const y = TOP + 2 * joint[0];
    [-1, 1].forEach((side, i) => {
      const ball = [X + side * low[1], TOP + low[0]];
      arms[i].draw([[X, TOP], ball]);
      links[i].draw([
        [X + side * joint[1], TOP + joint[0]],
        [X + side * 12, y],
      ]);
      balls[i].shift(ball);
    });
    sleeve.shift([0, y - 7]);
    rod.draw([
      [X + 16, y],
      [420, y],
      [420, 200],
    ]);
    const open = 0.5 + (steam - 100) / 40;
    plate.draw([-1, 1].map(side => [420 + side * 23 * Math.sin(open), 200 - side * 23 * Math.cos(open)]));
    said[0].write(it`velocità: ${number(speed, 1)} giri`);
    said[1].write(it`vapore: ${whole(Math.round(steam))}`);
    said[2].write(it`vento secco: ${number(to.wind, 0)} giri`);
  };
  return { scene, steps, show };
}
