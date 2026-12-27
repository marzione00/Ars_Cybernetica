// The next generation if the neighbours of every place were alive by chance: the reckoning that is right once and then
// wrong by twelve times.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { LEFT, SOWN, balanced, mixed } from './model.mjs';

const TOP = 0.6;
/** The staircase between the curve and the diagonal, from a first share. */
function stairs(share, generations) {
  const list = [[share, 0]];
  for (let i = 0; i < generations; i++) {
    const next = mixed('square', share);
    list.push([share, next], [next, next]);
    share = next;
  }
  return list;
}
export function figure() {
  const scene = new Sheet(
    it`La quota occupata alla generazione seguente in funzione di quella attuale, se i vicini fossero indipendenti: una curva a campana che attraversa la diagonale due volte, al 19 e al 37 per cento; un punto molto più in basso segna il valore osservato, il 3 per cento`,
  );
  const ticks = [0, 0.2, 0.4, 0.6].map(v => [v, percent(v, 0)]);
  const at = plot(
    scene,
    {
      x: [0, TOP, it`caselle occupate`],
      y: [0, TOP, it`caselle occupate dopo una generazione`],
      width: 420,
      height: 320,
    },
    { x: ticks, y: ticks },
  );
  scene.wire([at([0, 0]), at([TOP, TOP])], 'track dashed');
  scene.wire(along(0, TOP, p => mixed('square', p)).map(at), 'curve blue');
  const paths = [
    scene.wire(stairs(0.24, 12).map(at), 'curve amber'),
    scene.wire(stairs(0.17, 6).map(at), 'curve amber'),
  ];
  const seen = LEFT.square[SOWN.indexOf(0.4)];
  const point = at([seen, seen]);
  const real = [
    scene.ring(point, 7, 'red'),
    scene.arrow([point[0] + 92, point[1] + 4], [point[0] + 14, point[1]], 'arrow red'),
    scene.text([point[0] + 98, point[1] + 9], it`ciò che si osserva`, 'start'),
  ];
  const steps = [
    it`La linea tratteggiata indica una quota che non cambia. La curva la attraversa due volte, al 19 e al 37 per cento.`,
    it`Partendo dal 24 per cento la quota sale a gradini, e si ferma al ${percent(balanced('square'), 0)}.`,
    it`Partendo dal 17 per cento, sotto il primo incrocio, i vicini sono troppo pochi. La quota scende, e il reticolo si vuota.`,
    it`Nella partita vera la quota finisce intorno al 3 per cento. I vicini non sono indipendenti, e il calcolo non lo sa.`,
  ];
  const show = (k, t) => {
    paths.forEach((path, i) => path.fade(k === i + 1 ? 1 : 0).reveal(k === i + 1 ? t : 1));
    real.forEach(part => part.fade(k === 3 ? t : 0));
  };
  return { scene, steps, show };
}
