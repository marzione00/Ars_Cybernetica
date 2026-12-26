// The number of struck machines against the size of the crew: the road by which the infection goes away is not the one
// by which it comes back.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { ALL, CURE, PREVENT, levels } from './model.mjs';

const MOST = 40;
const upper = p => (p <= CURE ? (levels(p)[1] ?? 0) : 0);

export function figure() {
  const scene = new Sheet(
    it`Le macchine colpite in funzione della squadra: rinforzandola diminuiscono lentamente e crollano a trenta al giorno; riducendola restano a zero fino a dieci, poi risalgono di colpo`,
  );
  const at = plot(
    scene,
    {
      x: [0, MOST, it`macchine che la squadra può ripulire in un giorno`],
      y: [0, ALL, it`macchine colpite`],
    },
    {
      x: [0, 10, 20, 30, 40].map(v => [v, whole(v)]),
      y: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
    },
  );
  const branch = (from, to, pick) => along(from, to, pick, 120).map(at);
  scene.wire(branch(0, CURE - 1e-6, upper), 'curve blue');
  scene.wire([at([PREVENT, 0]), at([MOST, 0])], 'curve blue');
  scene.wire(
    branch(PREVENT, CURE - 1e-6, p => levels(p)[0]),
    'track dashed',
  );
  scene.wire([at([0, 0]), at([PREVENT, 0])], 'track dashed');
  const state = scene.ring([0, 0], 9, 'amber lit');
  const fall = scene.arrow(at([CURE, upper(CURE - 1e-6)]), at([CURE, 14]), 'arrow amber');
  const rise = scene.arrow(at([PREVENT, 10]), at([PREVENT, upper(PREVENT) - 12]), 'arrow red');
  scene.key(
    [0, 330],
    [
      ['blue', it`stati nei quali il numero si mantiene`],
      ['', it`soglia fra i due`],
    ],
  );
  const steps = [
    it`La squadra può ripulire cinque macchine al giorno. Quasi tutta la nave è colpita.`,
    it`La squadra viene rinforzata fino a trenta. Le macchine colpite diminuiscono di poco per volta, da ${whole(Math.round(upper(5)))} a ${whole(Math.round(upper(30)))}.`,
    it`A ${number(CURE, 1)} lo stato con molte macchine colpite cessa di esistere, e il numero crolla a zero.`,
    it`La squadra viene ridotta di nuovo. A venti, dove durante l’andata le macchine colpite erano ${whole(Math.round(upper(20)))}, adesso sono zero.`,
    it`Soltanto sotto ${whole(PREVENT)} una scheda sfuggita torna a diffondersi, e il numero risale fino a ${whole(Math.round(upper(PREVENT)))}.`,
  ];
  const show = (k, t) => {
    const place = [
      [5, upper(5)],
      [mix(5, 30, t), upper(mix(5, 30, t))],
      [mix(30, CURE, Math.min(1, 4 * t)), 0],
      [mix(CURE, 20, t), 0],
      [mix(20, PREVENT, Math.min(1, 2 * t)), upper(PREVENT) * Math.max(0, 2 * t - 1)],
    ][k];
    if (k === 2) place[1] = t < 0.25 ? upper(place[0] - 1e-6) : upper(CURE - 1e-6) * (1 - (t - 0.25) / 0.75);
    state.shift(at(place));
    fall.fade(k >= 2 ? 1 : 0);
    rise.fade(k >= 4 ? 1 : 0);
  };
  return { scene, steps, show };
}
