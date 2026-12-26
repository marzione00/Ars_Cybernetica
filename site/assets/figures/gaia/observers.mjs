// Sixty planets left to chance, and the only ones from which somebody can look back.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { worlds } from '../../system/worlds.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const SIXTY = worlds({ n: 60, strength: 0, accidents: 10, pull: 0 }, generator(16));
export const LEFT = SIXTY.lived.filter(Boolean).length;

export function figure() {
  const scene = new Sheet(
    it`Le temperature di sessanta pianeti per tre miliardi di anni: quasi tutte escono dall’intervallo abitabile e si interrompono, e soltanto poche arrivano fino alla fine`,
  );
  const at = plot(
    scene,
    { x: [0, 3, it`miliardi di anni`], y: [-10, 60, it`temperatura, in gradi`] },
    { x: [0, 1, 2, 3].map(v => [v, whole(v)]), y: [-10, 0, 20, 40, 60].map(v => [v, whole(v)]) },
  );
  const lines = SIXTY.courses.map((course, i) =>
    scene.wire(
      course.map((temperature, k) => at([(3 * k) / SIXTY.end, temperature])),
      SIXTY.lived[i] ? 'curve blue' : 'track',
    ),
  );
  const steps = [
    it`Sessanta pianeti nascono abitabili. Nessuno possiede un meccanismo che ne regoli la temperatura, la quale varia a caso.`,
    it`Uno dopo l’altro escono dall’intervallo, e vengono perduti. Dopo tre miliardi di anni ne restano ${whole(LEFT)}.`,
    it`Chi si domanda perché il proprio pianeta sia rimasto abitabile vive su uno di questi. Degli altri non conosce la storia, e nessuno gliela può raccontare.`,
  ];
  const show = (k, t) =>
    lines.forEach((line, i) => {
      const whole3 = SIXTY.courses[i].length / (SIXTY.end + 1);
      const reached = k === 0 ? 0.12 * t : k === 1 ? 0.12 + 0.88 * t : 1;
      line.reveal(Math.min(1, reached / whole3)).fade(k === 2 && !SIXTY.lived[i] ? 1 - t : 1);
    });
  return { scene, steps, show };
}
