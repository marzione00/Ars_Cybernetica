// The eigenvalues of forty communities joined at random: a disc around −1 (May, 1972), which becomes an ellipse when in
// each pair one species feeds on the other (Allesina and Tang, 2012).
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { steady, webs } from '../../system/communities.mjs';
import { generator } from '../../system/random.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const RULES = { joined: 0.3, strength: 0.4 };
const [FEW, MANY] = [10, 40]; // species
export const GROUPS = [
  { size: FEW, hunts: 0 },
  { size: MANY, hunts: 0 },
  { size: MANY, hunts: 1 },
].map(one => webs({ ...RULES, ...one }, generator(5)));
export const STEADY = GROUPS.map(steady);
const [X, Y] = [
  [-4.6, 2.6],
  [-2.6, 2.6],
];
const oval = ([a, b], parts = 72) =>
  Array.from({ length: parts + 1 }, (_, i) => {
    const angle = (2 * Math.PI * i) / parts;
    return [-1 + a * Math.cos(angle), b * Math.sin(angle)];
  });

export function figure() {
  const scene = new Sheet(
    it`Gli autovalori di quaranta comunità casuali: con ${whole(FEW)} specie formano un disco a sinistra della linea dello zero, con ${whole(MANY)} il disco la supera, con altrettante specie che si nutrono l’una dell’altra diventa un’ellisse stretta e alta che resta a sinistra`,
  );
  const at = plot(
    scene,
    {
      x: [...X, it`parte reale: positiva se lo scostamento cresce`],
      y: [...Y, it`parte immaginaria: rapidità dell’oscillazione`],
      width: 560,
      height: 404,
    },
    {
      x: [-4, -3, -2, -1, 0, 1, 2].map(v => [v, whole(v)]),
      y: [-2, -1, 0, 1, 2].map(v => [v, whole(v)]),
    },
  );
  const bad = scene.tile([at([0, Y[1]]), at([X[1], Y[1]]), at([X[1], Y[0]]), at([0, Y[0]])], 'red');
  scene.wire([at([0, Y[0]]), at([0, Y[1]])], 'curve red');
  const clouds = GROUPS.map((group, i) => {
    const values = group.all.flatMap(one => one.values);
    return {
      count: values.length,
      dots: scene.dots(values.map(at), ['teal', 'amber', 'green'][i]),
      edge: scene.wire(oval(group.axes).map(at), 'curve blue dashed'),
    };
  });
  scene.key(
    [0, 476],
    [
      ['teal', it`${whole(FEW)} specie, effetti indipendenti`],
      ['amber', it`${whole(MANY)} specie, effetti indipendenti`],
      ['green', it`${whole(MANY)} specie, prede e predatori`],
      ['red', it`zona instabile`],
    ],
  );
  const steps = [
    it`Con ${whole(FEW)} specie i punti stanno in un disco intorno a −1. Quasi nessuno supera lo zero, e le comunità stabili sono ${whole(40 * STEADY[0])} su 40.`,
    it`Con ${whole(MANY)} specie il disco si allarga, e supera la linea. Le comunità stabili sono ${whole(40 * STEADY[1])} su 40.`,
    it`Se in ogni coppia una specie si nutre dell’altra, il disco si schiaccia in un’ellisse. Le oscillazioni sono più rapide, la linea non viene raggiunta, e le comunità stabili sono ${whole(40 * STEADY[2])} su 40.`,
  ];
  const show = (k, t) => {
    bad.fade(0.22);
    clouds.forEach(({ dots, edge, count }, i) => {
      dots.fade(i === k ? 1 : 0).first(Math.round(i === k ? t * count : count));
      edge.fade(i === k ? 1 : 0);
    });
  };
  return { scene, steps, show };
}
