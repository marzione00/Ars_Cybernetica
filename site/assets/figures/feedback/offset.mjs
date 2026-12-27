// What is left of the deviation, against the strength of the governor.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { WIND, offset } from './model.mjs';

const PLACES = [0, 25, 50, 100, 200];

export function figure() {
  const scene = new Sheet(
    it`Lo scarto che rimane diminuisce al crescere della forza del regolatore, da tre giri verso zero, sempre più lentamente e senza raggiungerlo`,
  );
  const at = plot(
    scene,
    { x: [0, 200, it`forza del regolatore`], y: [0, 3, it`scarto che rimane, in giri`] },
    { x: PLACES.map(v => [v, whole(v)]), y: [0, 1, 2, 3].map(v => [v, whole(v)]) },
  );
  scene.wire(along(0, 200, K => offset(K), 120).map(at), 'curve blue');
  const mark = scene.ring([0, 0], 8, 'amber lit');
  const said = scene.text(at([200, 2.7]), '', 'end');
  const steps = [
    it`Senza regolatore la macchina perde tutti i ${WIND} giri che il vento le toglie.`,
    ...PLACES.slice(1).map((K, i) =>
      i
        ? it`Con una forza di ${K} lo scarto è di ${number(offset(K), 2)} giri, ${number((100 * offset(K)) / WIND, 0)} centesimi di quello iniziale.`
        : it`Bastano ${K} parti di vapore per giro perché lo scarto scenda a ${number(offset(K), 1)}.`,
    ),
  ];
  const show = (k, t) => {
    const K = mix(PLACES[Math.max(0, k - 1)], PLACES[k], t);
    mark.shift(at([K, offset(K)]));
    said.write(it`scarto: ${number(offset(K), 2)} giri`);
  };
  return { scene, steps, show };
}
