// One planet that passes from an arrangement to another: the short-lived ones are many, the long-lived ones fill the time.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const SHORTEST = 1;
export const LONGEST = 1000; // how long an arrangement lasts: every power of ten is equally likely
const random = generator(21);
export const LIVES = [];
for (let sum = 0; sum < 2400; sum += LIVES.at(-1))
  LIVES.push(SHORTEST * (LONGEST / SHORTEST) ** random.share());
export const SPAN = LIVES.reduce((a, b) => a + b, 0);
const LONG = 100;
export const FEW = LIVES.filter(life => life > LONG).length;
export const SHARE = LIVES.filter(life => life > LONG).reduce((a, b) => a + b, 0) / SPAN;

const [WIDTH, HIGH] = [600, 54];

export function figure() {
  const scene = new Sheet(
    it`Una striscia del tempo divisa in tratti, uno per ogni assetto di un pianeta: molti tratti brevissimi e pochi tratti lunghi, che occupano quasi tutta la striscia`,
  );
  let x = 0;
  const bands = LIVES.map((life, i) => {
    const wide = (life / SPAN) * WIDTH;
    const band = scene.cell(
      [x, 0],
      [Math.max(1, wide), HIGH],
      '',
      life > LONG ? 'blue' : i % 2 ? 'red' : 'amber',
    );
    x += wide;
    return { band, life };
  });
  scene.arrow([0, HIGH + 24], [WIDTH, HIGH + 24], 'arrow');
  scene.text([WIDTH, HIGH + 48], it`tempo`, 'end quiet');
  scene.key(
    [0, HIGH + 72],
    [
      ['blue', it`assetti durevoli`],
      ['red', it`assetti di breve durata`],
    ],
  );
  const steps = [
    it`Un solo pianeta passa per ${whole(LIVES.length)} assetti diversi. Quando uno di essi si rivela instabile viene sconvolto, e ne comincia un altro qualunque.`,
    it`Gli assetti durevoli sono ${whole(FEW)}, e nulla li ha favoriti. Occupano però il ${percent(SHARE, 0)} del tempo.`,
    it`Chi osserva il pianeta in un istante preso a caso lo trova quasi certamente in uno di essi. È una selezione senza discendenti, compiuta dalla sola durata.`,
  ];
  const show = (k, t) =>
    bands.forEach(({ band, life }, i) => {
      if (k === 0) band.fade(i / LIVES.length <= t ? 1 : 0);
      else band.fade(life > LONG ? 1 : 1 - 0.7 * (k === 1 ? t : 1));
    });
  return { scene, steps, show };
}
