// A gale that asks for more steam than the valve can give: the second wheel goes on counting, and must undo its count.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { WANTED, voyage } from './model.mjs';

const TIME = 160;
const GALE = { K: 25, q: 5, wind: 5, to: 70, most: 120 };
export const HEEDLESS = voyage(GALE, TIME);
export const CAREFUL = voyage({ ...GALE, careful: true }, TIME);
export const when = (list, time) => list.find(({ t }) => t >= time - 1e-9);

export function figure() {
  const scene = new Sheet(
    it`La velocità durante una burrasca di un’ora e dopo: la macchina non riesce a tenere i sedici giri, e quando il vento cade li supera a lungo, perché la seconda ruota ha continuato a girare`,
  );
  const at = plot(
    scene,
    { x: [0, TIME, it`minuti`], y: [13, 20, it`velocità, in giri`] },
    {
      x: [0, 40, 80, 120, 160].map(v => [v, whole(v)]),
      y: [13, 14, 15, 16, 17, 18, 19].map(v => [v, whole(v)]),
    },
  );
  scene.wire([at([0, WANTED]), at([TIME, WANTED])], 'track dashed');
  const draw = (list, to) => list.filter(({ t }) => t <= to).map(({ t, v }) => at([t, v]));
  const careful = scene.wire([at([0, WANTED])], 'curve blue');
  const heedless = scene.wire([at([0, WANTED])], 'curve red');
  scene.key(
    [0, 330],
    [
      ['red', it`la seconda ruota gira sempre`],
      ['blue', it`si arresta quando la valvola è tutta aperta`],
    ],
  );
  const most = HEEDLESS.reduce((a, b) => (b.v > a.v ? b : a));
  const steps = [
    it`Una burrasca toglie alla macchina cinque giri. La valvola si apre del tutto, e il vapore basta soltanto per ${number(when(HEEDLESS, 69).v, 1)} giri.`,
    it`Lo scarto rimane, e la seconda ruota continua a girare senza effetto. Alla fine dell’ora chiede ${whole(Math.round(when(HEEDLESS, 69).w))} parti di vapore che la valvola non può dare.`,
    it`Il vento cade. La ruota deve percorrere a ritroso tutta la strada, e per più di quaranta minuti la macchina supera la velocità voluta, fino a ${number(most.v, 1)} giri.`,
    it`Se la ruota si arresta quando la valvola è tutta aperta, la macchina ritrova la propria velocità in una decina di minuti.`,
  ];
  const show = (k, t) => {
    const to = [40 * t, 40 + 30 * t, 70 + 90 * t, TIME][k];
    heedless.draw(draw(HEEDLESS, to)).fade(k === 3 ? 0.4 : 1);
    careful.draw(draw(CAREFUL, k === 3 ? TIME * t : 0)).fade(k === 3 ? 1 : 0);
  };
  return { scene, steps, show };
}
