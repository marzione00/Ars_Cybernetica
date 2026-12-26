// The same model as a landscape: the state goes down, and rests at the bottom of a valley. Which valley it reaches
// depends on where it begins, until one of the two disappears.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { ALL, height, levels } from './model.mjs';

const CREW = 25;
/** The crew and the struck machines at each moment. */
const MOMENTS = [
  { p: CREW, x: 60 },
  { p: CREW, x: 0 },
  { p: CREW, x: 120 },
  { p: CREW, x: levels(CREW)[1] },
  { p: 30, x: levels(30)[1] },
  { p: 32, x: 0 },
];
const [SCALE, LOWEST, HIGHEST] = [1000, -0.6, 1.1];

export function figure() {
  const scene = new Sheet(
    it`Un profilo con due valli separate da un dosso: una pallina che parte prima del dosso rotola verso zero, una che parte oltre si ferma a duecentosettantadue macchine, finché la seconda valle scompare`,
  );
  const at = plot(
    scene,
    { x: [0, ALL, it`macchine colpite`], y: [LOWEST, HIGHEST + 0.2, ''] },
    { x: [0, 100, 200, 300, 400].map(v => [v, whole(v)]), y: [] },
  );
  const ground = scene.wire([at([0, 0])], 'curve blue');
  const ball = scene.ring([0, 0], 10, 'amber lit');
  const told = scene.text(at([ALL, HIGHEST + 0.12]), '', 'end quiet');
  const [low, high] = levels(CREW).map(Math.round);
  const steps = [
    it`Il pendio indica in quale direzione cambia il numero delle macchine colpite, e quanto rapidamente. Con una squadra da ${whole(CREW)} macchine al giorno vi sono due valli, separate da un dosso a quota ${whole(low)}.`,
    it`Sessanta macchine colpite si trovano prima del dosso. Il loro numero scende a zero senza che la squadra debba essere rinforzata.`,
    it`Centoventi si trovano oltre il dosso. La squadra è la stessa, la scheda è la stessa.`,
    it`Il numero cresce fino a ${whole(high)} e vi resta. La squadra lavora ogni giorno quasi a pieno ritmo, e ogni giorno altrettante macchine vengono colpite.`,
    it`Portando la squadra a trenta la valle si fa meno profonda, e la pallina vi rimane ancora. Il rinforzo ha ridotto le macchine colpite a ${whole(Math.round(levels(30)[1]))}.`,
    it`Poco oltre, la seconda valle scompare. Non essendovi più nulla che la trattenga, la pallina percorre l’intero pendio fino a zero.`,
  ];
  const show = (k, t) => {
    const [from, to] = [MOMENTS[Math.max(0, k - 1)], MOMENTS[k]];
    const p = mix(from.p, to.p, k === 5 ? Math.min(1, 3 * t) : t);
    const x = mix(from.x, to.x, k === 5 ? Math.max(0, (3 * t - 1) / 2) : t);
    ground.draw(
      along(0, ALL, v => height(v, p) / SCALE, 120)
        .filter(([, y]) => y <= HIGHEST)
        .map(at),
    );
    const [px, py] = at([x, height(x, p) / SCALE]);
    ball.shift([px, py - 11]);
    told.write(it`squadra: ${whole(Math.round(p))} macchine al giorno, colpite: ${whole(Math.round(x))}`);
  };
  return { scene, steps, show };
}
