// How every daisy grows at its own temperature, and why two of them can live together only at the same height.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BEST, both, growth } from './model.mjs';

export function figure() {
  const scene = new Sheet(
    it`La crescita di una margherita in funzione della sua temperatura: un arco nullo a cinque e a quaranta gradi, con la cima a ventidue e mezzo; due segni alla stessa altezza, uno a diciassette e mezzo per le bianche e uno a ventisette e mezzo per le scure`,
  );
  const at = plot(
    scene,
    { x: [0, 45, it`temperatura della margherita, in gradi`], y: [0, 1.1, it`crescita`] },
    {
      x: [5, 10, 15, 20, 25, 30, 35, 40].map(v => [v, whole(v)]),
      y: [0, 0.5, 1].map(v => [v, number(v, 1)]),
    },
  );
  scene.wire(along(4, 41, growth).map(at), 'curve');
  const { half } = both();
  const height = growth(BEST - half);
  const level = scene.wire([at([0, height]), at([45, height])], 'track dashed');
  const white = scene.ring([0, 0], 9, 'amber lit');
  const dark = scene.ring([0, 0], 9, 'teal lit');
  scene.key(
    [0, 330],
    [
      ['amber', it`margherite bianche`],
      ['teal', it`margherite scure`],
    ],
  );
  const steps = [
    it`Sotto i cinque gradi e sopra i quaranta nessuna margherita cresce. Le bianche rimandano la luce e sono sempre più fresche delle scure, di dieci gradi esatti.`,
    it`Con una stella debole le scure si trovano vicine alla cima e le bianche quasi al limite. Le scure si diffondono, e scaldano il pianeta.`,
    it`Le due varietà convivono soltanto quando crescono con la stessa rapidità. Accade a ${number(BEST - half, 1)} e a ${number(BEST + half, 1)} gradi, qualunque sia la luce della stella.`,
  ];
  // The temperature of the white ones at every moment: those of the dark ones are ten degrees more.
  const PLACES = [12, 9, BEST - half];
  const show = (k, t) => {
    const from = PLACES[Math.max(0, k - 1)];
    const cool = from + (PLACES[k] - from) * t;
    white.shift(at([cool, growth(cool)]));
    dark.shift(at([cool + 2 * half, growth(cool + 2 * half)]));
    level.fade(k === 2 ? t : 0);
  };
  return { scene, steps, show };
}
