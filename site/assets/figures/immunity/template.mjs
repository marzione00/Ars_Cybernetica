// Two explanations of the antibody: a shape moulded on the antigen, and a shape chosen among those already present.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { during, mix } from '../engine/space.mjs';

const [UNIT, WIDE, DEEP] = [11, 16, 24];
const ANTIGEN = [4, 1, 3, 2];
const FIT = ANTIGEN.map(h => 5 - h);
// Six shapes that exist before the antigen arrives; the fourth is the one that fits.
const READY = [[3, 3, 1, 2], [2, 4, 4, 1], [4, 1, 2, 3], FIT, [1, 2, 4, 4], [3, 1, 1, 4]];
const RIGHT = 250;

export function figure() {
  const scene = new Scene(
    it`A sinistra un anticorpo si modella sull’antigene; a destra l’antigene incontra sei forme già pronte, e quella che combacia si moltiplica`,
  );
  scene.box([0, 0, -8], [190, 210, 8], 'board');
  scene.box([RIGHT, 0, -8], [360, 260, 8], 'board');
  scene.engrave([95, 196], it`Istruzione`, { size: 17 });
  scene.engrave([RIGHT + 180, 244], it`Selezione`, { size: 17 });
  const shape = ([x, y], heights, colour) => {
    const bars = heights.map((_, i) => scene.column([x + i * WIDE, y, 0], [WIDE, DEEP], colour));
    return {
      bars,
      grow: (list, share = 1) => bars.forEach((bar, i) => bar.grow(Math.max(2, list[i] * UNIT * share))),
      fade: opacity => bars.forEach(bar => bar.fade(opacity)),
      colour: name => bars.forEach(bar => bar.colour(name)),
    };
  };
  const seen = shape([60, 30], ANTIGEN, 'blue');
  const mould = shape([60, 95], FIT, 'amber');
  const arrived = shape([RIGHT + 148, 16], ANTIGEN, 'blue');
  const copies = [0, 1, 2].map(i => shape([RIGHT + 34 + i * 114, 130], FIT, 'amber'));
  const ready = READY.map((_, i) =>
    shape([RIGHT + 34 + (i % 3) * 114, i < 3 ? 84 : 166], READY[i], i === 3 ? 'amber' : ''),
  );
  seen.grow(ANTIGEN);
  arrived.grow(ANTIGEN);
  copies.forEach(one => one.grow(FIT));
  ready.forEach((one, i) => one.grow(READY[i]));
  scene.plate([92, 42, 34], [-60, -46], it`antigene`, 'blue');
  scene.plate([RIGHT + 180, 28, 34], [54, -44], it`antigene`, 'blue');
  const steps = [
    it`L’antigene ha una forma, qui ridotta a quattro altezze. Un anticorpo lo riconosce quando le sue altezze ne sono il complemento.`,
    it`Nell’ipotesi di Pauling la molecola nasce senza una forma propria e si ripiega a contatto con l’antigene, che le fa da stampo.`,
    it`Nell’ipotesi di Burnet le forme esistono prima dell’incontro. L’antigene ne trova una che gli si adatta e lascia indifferenti le altre.`,
    it`La cellula che porta la forma adatta si divide. La popolazione cambia composizione, e nessuna molecola ha ricevuto istruzioni.`,
  ];
  const show = (k, t) => {
    mould.grow(FIT.map(h => (k === 0 ? 0 : k === 1 ? mix(0, h, t) : h)));
    ready.forEach((one, i) => {
      const chosen = i === 3;
      one.fade(k < 2 ? 0.25 : k === 2 ? mix(0.25, 1, t) : chosen ? 1 - during(t, 0, 0.4) : mix(1, 0.12, t));
      one.colour(chosen && k >= 2 ? 'amber' : '');
    });
    copies.forEach(one => one.fade(k === 3 ? during(t, 0.3, 1) : 0));
    arrived.fade(k < 2 ? 0.25 : k === 2 ? mix(0.25, 1, t) : 1);
  };
  return { scene, steps, show };
}
