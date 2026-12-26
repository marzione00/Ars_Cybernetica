// Three ways of looking at a deviation: what it is, what it has been, where it is going (Minorsky, 1922).
import { it } from '../../common/i18n.mjs';
import { along } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const wave = t => 60 * Math.sin(t / 1.6) * Math.exp(-t / 14) + 26;
const NOW = 6.2;

export function figure() {
  const scene = new Sheet(
    it`La curva di uno scarto nel tempo con tre letture: l’altezza nel momento presente, l’area percorsa nel passato, la pendenza che ne indica il seguito`,
  );
  const at = ([t, y]) => [t * 54, 130 - y];
  scene.wire([at([0, 0]), at([10, 0])], 'axis');
  const area = scene.tile([at([0, 0]), ...along(0, NOW, wave).map(at), at([NOW, 0])], 'teal');
  scene.wire(along(0, NOW, wave).map(at), 'curve blue');
  scene.wire(along(NOW, 10, wave).map(at), 'track dashed');
  const present = scene.wire([at([NOW, 0]), at([NOW, wave(NOW)])], 'curve amber');
  const slope = (wave(NOW + 0.01) - wave(NOW - 0.01)) / 0.02;
  const future = scene.arrow(at([NOW, wave(NOW)]), at([NOW + 1.7, wave(NOW) + 1.7 * slope]), 'arrow red');
  scene.ring(at([NOW, wave(NOW)]), 7, 'amber lit');
  scene.text(
    at([NOW, 0]).map((v, i) => v + (i ? 24 : 0)),
    it`adesso`,
    'quiet',
  );
  scene.text(at([10, -26]), it`tempo`, 'end quiet');
  scene.room([0, 20], [560, 240]);
  const steps = [
    it`Il primo modo guarda lo scarto presente. È quello del regolatore di Watt: a ogni scarto corrisponde un’apertura della valvola.`,
    it`Il secondo somma gli scarti passati. È quello della seconda ruota, che non si arresta finché ne rimane uno.`,
    it`Il terzo guarda la pendenza, e agisce prima che lo scarto si sia formato. È quello di un buon timoniere, che allenta la barra mentre la prua sta ancora tornando.`,
  ];
  const show = (k, t) => {
    present.fade(k === 0 ? 1 : 0.35);
    area.fade(k === 1 ? t : 0);
    future.fade(k === 2 ? t : 0);
  };
  return { scene, steps, show };
}
