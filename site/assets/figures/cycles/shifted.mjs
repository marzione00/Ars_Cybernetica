// What the living change in the thermostat of the rocks: the value that is kept, and nothing of the way it is kept.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { LEFT, settled } from './model.mjs';

const LIVES = [1, 0.1, 0.01];
const HUES = ['blue', 'amber', 'red'];

export function figure() {
  const scene = new Sheet(
    it`Tre rette parallele: la temperatura della Terra secondo il calore ricevuto dal Sole, con la vita di oggi, con un decimo e con un centesimo della sua azione sulle rocce; le rette hanno la stessa pendenza e distano sedici gradi`,
  );
  const at = plot(
    scene,
    { x: [-20, 20, it`variazione dovuta al Sole, in gradi`], y: [0, 60, it`temperatura, in gradi`] },
    { x: [-20, -10, 0, 10, 20].map(v => [v, whole(v)]), y: [0, 20, 40, 60].map(v => [v, whole(v)]) },
  );
  const lines = LIVES.map((life, i) =>
    scene.wire(along(-20, 20, star => settled({ star, life }), 2).map(at), `curve ${HUES[i]}`),
  );
  scene.key(
    [0, 330],
    [
      ['blue', it`l’azione di oggi`],
      ['amber', it`un decimo`],
      ['red', it`un centesimo`],
    ],
  );
  const steps = [
    it`Con la vita di oggi un aumento di dieci gradi dovuto al Sole ne lascia ${number(10 * LEFT, 1)}. Il resto viene tolto dalle rocce.`,
    it`Se radici, muschi e licheni agissero dieci volte meno la temperatura sarebbe di ${number(settled({ life: 0.1 }), 0)} gradi, con cento volte meno di ${number(settled({ life: 0.01 }), 0)}. Le rette restano parallele. L’esattezza della regolazione è la stessa.`,
  ];
  const show = (k, t) => lines.forEach((line, i) => line.fade(i ? (k ? t : 0) : 1));
  return { scene, steps, show };
}
