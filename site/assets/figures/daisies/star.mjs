// The temperature of the planet while its star grows brighter, with the daisies and without them.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { bare, sweep } from './model.mjs';

export const LIGHTS = along(0.6, 1.7, light => light, 88).map(([light]) => light);

/** The temperature against the light: it gives the point of the drawing for [light, degrees]. */
export const axes = scene =>
  plot(
    scene,
    { x: [0.6, 1.7, it`luce della stella`], y: [-10, 70, it`temperatura del pianeta, in gradi`] },
    {
      x: [0.6, 0.8, 1, 1.2, 1.4, 1.6].map(v => [v, number(v, 1)]),
      y: [-10, 0, 20, 40, 60].map(v => [v, whole(v)]),
    },
  );
export function figure() {
  const scene = new Sheet(
    it`La temperatura contro la luce della stella: senza fiori sale di continuo da meno nove a sessantanove gradi, con i fiori rimane fra venticinque e venti in un largo intervallo e scende mentre la luce cresce`,
  );
  const at = axes(scene);
  const without = scene.wire(along(0.6, 1.7, bare).map(at), 'curve red');
  const course = sweep(LIGHTS);
  const alive = scene.wire(
    course.map(({ light, degrees }) => at([light, degrees])),
    'curve blue',
  );
  scene.key(
    [0, 330],
    [
      ['red', it`senza fiori`],
      ['blue', it`con le margherite`],
    ],
  );
  const alone = course.filter(({ light }) => light < 1.32 && light > 0.74).map(({ degrees }) => degrees);
  const steps = [
    it`Senza fiori la temperatura segue la stella. Quando la luce raddoppia aumenta di oltre cinquanta gradi.`,
    it`Con le margherite balza a circa ${whole(Math.round(Math.max(...alone)))} gradi appena le scure possono vivere. Da quel punto diminuisce lentamente, fino a ${whole(Math.round(Math.min(...alone)))}, mentre la stella si scalda.`,
    it`Oltre una certa luce neppure un suolo tutto bianco è sufficiente. I fiori muoiono insieme, e la temperatura salta al valore che avrebbe avuto senza di loro.`,
  ];
  const show = (k, t) => {
    without.reveal(k ? 1 : t);
    const until = [0, 0.72, 1];
    alive.fade(k ? 1 : 0).reveal(k ? until[k - 1] + (until[k] - until[k - 1]) * t : 0);
  };
  return { scene, steps, show };
}
