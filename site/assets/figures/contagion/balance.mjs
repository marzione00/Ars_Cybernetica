// The two rates of an infection that comes back: the machines struck and those cleaned in a day, against the share that
// carries the card. Where the lines meet the number no longer changes.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { along, plot } from '../engine/plot.mjs';

const RATIOS = [0.8, 0.8, 2, 5];
/** The share that carries the card when the two rates are equal. */
export const settled = ratio => Math.max(0, 1 - 1 / ratio);

export function figure() {
  const scene = new Sheet(
    it`Il ritmo del contagio e quello della scoperta al crescere della quota di macchine colpite; oltre la soglia le due linee si incontrano in un punto diverso da zero`,
  );
  const top = 1.3;
  const at = plot(
    scene,
    { x: [0, 1, it`quota di macchine colpite`], y: [0, top, it`macchine al giorno`] },
    { x: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v, 0)]), y: [] },
  );
  const rate = ratio => along(0, 1, x => ratio * x * (1 - x)).map(at);
  scene.wire([at([0, 0]), at([1, 1])], 'curve amber');
  scene.text(at([0.9, 1]), it`ripulite`, 'amber end');
  const curve = scene.wire(rate(0.8), 'curve red');
  const name = scene.text([0, 0], it`colpite`, 'red');
  const mark = scene.ring([0, 0], 8, 'blue');
  const steps = [
    it`Ogni macchina colpita viene scoperta dopo un tempo medio uguale per tutte. Le macchine ripulite in un giorno sono quindi proporzionali a quelle colpite.`,
    it`Con R = ${number(0.8)} il contagio resta sempre al di sotto della scoperta. Qualunque sia l’inizio, il numero delle macchine colpite diminuisce fino a zero.`,
    it`Con R = 2 il contagio prevale finché le macchine colpite sono meno del ${percent(settled(2), 0)}, e cede oltre quella quota. L’incontro delle due linee è un equilibrio stabile.`,
    it`Con R = 5, il valore scelto dai ricercatori dell’IBM per la loro simulazione, l’equilibrio sale all’${percent(settled(5), 0)}.`,
  ];
  const show = (k, t) => {
    const ratio = mix(RATIOS[Math.max(0, k - 1)], RATIOS[k], t);
    const share = settled(ratio);
    curve.draw(rate(ratio)).fade(k ? (k === 1 ? t : 1) : 0);
    const [x, y] = at([0.87, ratio * 0.87 * 0.13]);
    name.shift([x + 34, y - 8]).fade(k ? (k === 1 ? t : 1) : 0);
    mark.shift(at([share, share])).fade(k > 1 ? 1 : 0);
  };
  return { scene, steps, show };
}
