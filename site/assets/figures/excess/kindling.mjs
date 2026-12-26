// The alarms that a certain number of stopped machines raises, against the machines that are checked and started again:
// a quicker check brings the second line above the first.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { SLOWEST, alarms, kindled } from './model.mjs';

const TIMES = [1, 1, SLOWEST, 0.5];
const MOST = 80;

export function figure() {
  const scene = new Sheet(
    it`Le macchine fermate dagli allarmi e quelle rimesse in moto dalle verifiche: con un giorno per verifica le due linee si incontrano a otto e a cinquantadue macchine ferme, con mezza giornata non si incontrano`,
  );
  const top = 62;
  const at = plot(
    scene,
    { x: [0, MOST, it`macchine ferme`], y: [0, top, it`macchine al giorno`] },
    {
      x: [0, 20, 40, 60, 80].map(v => [v, whole(v)]),
      y: [0, 20, 40, 60].map(v => [v, whole(v)]),
    },
  );
  scene.wire(along(0, MOST, alarms).map(at), 'curve red');
  scene.text(at([74, 52]), it`fermate`, 'red');
  const back = scene.wire([at([0, 0])], 'curve amber');
  const name = scene.text([0, 0], it`rimesse in moto`, 'amber end');
  const marks = [scene.ring([0, 0], 8, ''), scene.ring([0, 0], 8, 'red lit')];
  const [low, high] = kindled(1).map(Math.round);
  const steps = [
    it`Poche macchine ferme provocano pochi allarmi, perché occorrono due anomalie nello stesso giorno. Quando sono molte gli allarmi non superano i sessanta al giorno.`,
    it`Se una verifica dura un giorno, fino a ${whole(low)} macchine ferme prevale la ripresa. Oltre prevalgono gli allarmi, e il numero si stabilizza a ${whole(high)}.`,
    it`Con sedici ore per verifica le due linee si toccano in un punto. È la durata massima con la quale gli allarmi si spengono sempre.`,
    it`Con mezza giornata la ripresa prevale dovunque. Qualunque numero di macchine ferme si riduce a zero.`,
  ];
  const show = (k, t) => {
    const T = mix(TIMES[Math.max(0, k - 1)], TIMES[k], t);
    const end = Math.min(MOST, top * T);
    back.draw([at([0, 0]), at([end, end / T])]).fade(k ? 1 : 0);
    const [x, y] = at([end, end / T]);
    name.shift([x - 10, y + 4]).fade(k ? 1 : 0);
    const found = kindled(k === 2 && t === 1 ? SLOWEST + 1e-9 : T);
    marks.forEach((mark, i) => {
      if (found.length) mark.shift(at([found[i], alarms(found[i])]));
      mark.fade(k && found.length ? 1 : 0);
    });
  };
  return { scene, steps, show };
}
