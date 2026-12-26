// Why the environment always seems made for those who live in it: it is they who have moved towards it.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [SPRING, SEA] = [78, 22]; // degrees of a hot spring, and of the water from which its bacteria came
const WIDTH = 11;
const bell = middle => x => Math.exp(-(((x - middle) / WIDTH) ** 2) / 2);

export function figure() {
  const scene = new Sheet(
    it`Il rendimento di un batterio secondo la temperatura: la curva parte centrata su ventidue gradi e si sposta fino a settantotto, la temperatura della sorgente in cui vive, che nel frattempo non è cambiata`,
  );
  const at = plot(
    scene,
    { x: [0, 100, it`temperatura, in gradi`], y: [0, 1.1, it`crescita del batterio`], height: 220 },
    { x: [0, 20, 40, 60, 80, 100].map(v => [v, whole(v)]), y: [] },
  );
  const spring = scene.wire([at([SPRING, 0]), at([SPRING, 1.1])], 'curve red dashed');
  scene.text(at([SPRING, 1.14]), it`sorgente`, '');
  const curveAt = middle => along(0, 100, bell(middle), 70).map(at);
  const first = scene.wire(curveAt(SEA), 'track');
  const marks = Array.from({ length: 24 }, () => scene.ring([0, 0], 3, 'blue lit'));
  const steps = [
    it`Un batterio cresce bene intorno ai ventidue gradi. La sorgente calda ne ha settantotto, e per lui è un luogo mortale.`,
    it`In molte generazioni i discendenti che tollerano più calore prevalgono, e la curva si sposta. La sorgente è rimasta com’era.`,
    it`Alla fine la sorgente sembra fatta per i suoi abitanti, e l’acqua tiepida li uccide. La corrispondenza è perfetta, e nessuno ha regolato la temperatura.`,
  ];
  const show = (k, t) => {
    const middle = k === 0 ? SEA : k === 1 ? SEA + (SPRING - SEA) * t : SPRING;
    const f = bell(middle);
    marks.forEach((mark, i) => {
      const x = middle + ((i - 11.5) / 11.5) * 2.6 * WIDTH;
      const seen = x >= 0 && x <= 100;
      mark.fade(seen ? 1 : 0).shift(at([Math.max(0, Math.min(100, x)), f(x)]));
    });
    first.fade(k ? 0.8 : 0);
    spring.fade(1);
  };
  return { scene, steps, show };
}
