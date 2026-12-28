// The two species of Paramecium of Gause (1934), alone and in the same tube, with the curves of the equations.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { AURELIA, CAUDATUM, TUBE, tube } from './model.mjs';

const DAYS = 16;
const single = k => tube(k ? [0, 2] : [2, 0], DAYS).map(({ t, x }) => [t, x[k]]);
const TOGETHER = tube([2, 2], DAYS);
const mixed = k => TOGETHER.map(({ t, x }) => [t, x[k]]);

export function figure() {
  const scene = new Sheet(
    it`Individui di due specie di parameci per sedici giorni: da sole si fermano a circa ${whole(TUBE.rooms[0])} e ${whole(TUBE.rooms[1])}, insieme la prima arriva a più di trecento e la seconda si riduce a nove`,
  );
  const at = plot(
    scene,
    { x: [0, DAYS, it`giorni`], y: [0, 500, it`individui in mezzo centimetro cubo`], height: 280 },
    {
      x: [0, 4, 8, 12, 16].map(v => [v, whole(v)]),
      y: [0, 100, 200, 300, 400, 500].map(v => [v, whole(v)]),
    },
  );
  const course = (counts, points, colour) => {
    const line = scene.wire(points.map(at), `curve ${colour}`);
    const rings = counts.map((count, day) => count !== null && scene.ring(at([day, count]), 4.5, colour));
    return { line, rings: rings.filter(Boolean) };
  };
  const groups = [
    [course(AURELIA.alone, single(0), 'teal'), course(CAUDATUM.alone, single(1), 'amber')],
    [course(AURELIA.mixed, mixed(0), 'teal'), course(CAUDATUM.mixed, mixed(1), 'amber')],
  ];
  scene.key(
    [0, 352],
    [
      ['teal', it`Paramecium aurelia`],
      ['amber', it`Paramecium caudatum`],
    ],
  );
  const steps = [
    it`Ciascuna specie, da sola in una provetta con cibo rinnovato ogni giorno, cresce e si ferma come le capre di Galatea. I cerchi sono i conteggi di Gause, le linee le equazioni.`,
    it`Nella stessa provetta crescono entrambe per quattro giorni. Poi il cibo scarseggia, e la seconda diminuisce fino quasi a scomparire, benché da sola prosperasse.`,
  ];
  const show = (k, t) =>
    groups.forEach((group, g) =>
      group.forEach(({ line, rings }) => {
        line.fade(g === k ? 1 : 0).reveal(t);
        rings.forEach((ring, i) => ring.fade(g === k && i / rings.length <= t ? 1 : 0));
      }),
    );
  return { scene, steps, show };
}
