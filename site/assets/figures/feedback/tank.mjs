// The second wheel: it turns as long as there is a deviation, and stops where the deviation is zero.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { WANTED, voyage } from './model.mjs';

const [TIME, K, Q] = [50, 25, 3];
export const COURSE = voyage({ K, q: Q }, TIME);
const MOMENTS = [10, 14, 22, 50];
const when = time => COURSE.find(({ t }) => t >= time - 1e-9);

export function figure() {
  const scene = new Sheet(
    it`In alto lo scarto dalla velocità voluta, che cresce quando si leva il vento e poi si annulla; in basso la posizione della seconda ruota, che sale finché vi è uno scarto e si arresta quando è scomparso`,
  );
  const above = plot(
    scene,
    { x: [0, TIME, ''], y: [0, 1, it`scarto, in giri`], height: 130 },
    { x: [], y: [0, 0.5, 1].map(v => [v, number(v, 1)]) },
  );
  const shade = scene.tile([above([0, 0]), above([0, 0]), above([0, 0])], 'amber');
  const error = scene.wire([above([0, 0])], 'curve amber');
  const low = ([x, y]) => [x, y + 210];
  scene.wire(
    [
      [0, 0],
      [0, 130],
      [560, 130],
    ].map(low),
    'axis',
  );
  const below = ([t, w]) => low([(t / TIME) * 560, 130 - (w / 25) * 130]);
  for (const v of [0, 10, 20]) scene.text([-12, below([0, v])[1] + 5], whole(v), 'end quiet');
  for (const v of [0, 10, 20, 30, 40, 50])
    scene.text([below([v, 0])[0], low([0, 151])[1]], whole(v), 'quiet');
  scene.text(low([0, -14]), it`vapore aggiunto dalla seconda ruota`, 'start');
  scene.text(low([560, 176]), it`minuti`, 'end');
  const wheel = scene.wire([below([0, 0])], 'curve blue');
  const steps = [
    it`Il mare è calmo. Lo scarto è zero e la seconda ruota non gira.`,
    it`Si leva il vento. La ruota gira tanto più in fretta quanto maggiore è lo scarto, e a ogni giro apre la valvola di un tratto.`,
    it`La macchina recupera, e la ruota rallenta. Il vapore che essa ha aggiunto è proporzionale all’area compresa fra la curva dello scarto e lo zero.`,
    it`Lo scarto è scomparso e la ruota è ferma dove si trovava, con ${number(COURSE.at(-1).w, 1)} parti di vapore in più. Ricorda il vento anche quando la velocità non ne porta più traccia.`,
  ];
  const show = (k, t) => {
    const time = (k ? MOMENTS[k - 1] : 0) + (MOMENTS[k] - (k ? MOMENTS[k - 1] : 0)) * t;
    const list = COURSE.filter(one => one.t <= time);
    const now = when(time);
    const curve = list.map(one => above([one.t, Math.max(0, WANTED - one.v)]));
    error.draw(curve);
    shade.draw([above([0, 0]), ...curve, above([now.t, 0])]);
    wheel.draw(list.map(one => below([one.t, one.w])));
  };
  return { scene, steps, show };
}
