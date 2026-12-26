// The Earth under a Sun that was fainter: with the carbon dioxide of today, and with the rocks at work.
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { NOW, balance, dimmed, settled, sun } from './model.mjs';

const FIRST = 4;
const star = ago => dimmed(sun(ago));

export function figure() {
  const scene = new Sheet(
    it`La temperatura della Terra dagli ultimi quattro miliardi di anni a oggi, secondo il calcolo: con l’anidride carbonica attuale sarebbe stata sotto zero fino a tre miliardi di anni fa, con l’azione delle rocce rimane fra sei e quindici gradi`,
  );
  const at = plot(
    scene,
    { x: [-FIRST, 0, it`miliardi di anni`], y: [-5, 20, it`temperatura, in gradi`] },
    { x: [-4, -3, -2, -1, 0].map(v => [v, whole(v)]), y: [-5, 0, 5, 10, 15, 20].map(v => [v, whole(v)]) },
  );
  scene.wire([at([-FIRST, 0]), at([0, 0])], 'track dashed');
  const fixed = scene.wire(along(-FIRST, 0, t => NOW + star(-t)).map(at), 'curve red');
  const rocks = scene.wire(along(-FIRST, 0, t => settled({ star: star(-t) })).map(at), 'curve blue');
  scene.key(
    [0, 330],
    [
      ['red', it`con l’anidride carbonica di oggi`],
      ['blue', it`con l’azione delle rocce`],
    ],
  );
  const steps = [
    it`Quattro miliardi di anni fa il Sole dava il ${percent(1 - sun(FIRST), 0)} di luce in meno. Con l’aria di oggi il mare sarebbe stato in gran parte gelato, e le rocce mostrano che era liquido.`,
    it`Con il freddo le rocce consumano poco, e l’anidride carbonica si accumula. In questo calcolo arriva a ${whole(Math.round(balance({ star: star(FIRST) })))} volte quella attuale, e la temperatura a ${number(settled({ star: star(FIRST) }), 0)} gradi.`,
  ];
  const show = (k, t) => {
    fixed.reveal(k ? 1 : t).fade(k ? 0.5 : 1);
    rocks.fade(k ? 1 : 0).reveal(k ? t : 0);
  };
  return { scene, steps, show };
}
