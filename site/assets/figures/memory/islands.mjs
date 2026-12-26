// The measles in the Faroe Islands, 1781 and 1846: who had been ill the first time was spared sixty-five years later.
import { it } from '../../common/i18n.mjs';
import { mix } from '../engine/space.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [FIRST, SECOND, FROM, TO, WIDTH] = [1781, 1846, 1770, 1850, 600];
/** Years of birth, for people like those of whom Panum tells; the first three had been ill in 1781. */
const BORN = [1772, 1776, 1780, 1779, 1795, 1812, 1829, 1841];
const ILL = 3; // the first ones, who had it as children
const NEVER = 3; // born before 1781, in a village that the first epidemic did not reach

export function figure() {
  const scene = new Sheet(
    it`Otto vite fra il 1770 e il 1850: le tre che attraversarono l’epidemia del 1781 non si ammalano in quella del 1846, le altre cinque sì`,
  );
  const x = year => ((year - FROM) / (TO - FROM)) * WIDTH;
  const y = i => 30 + i * 28;
  const bottom = y(BORN.length - 1) + 22;
  for (const year of [FIRST, SECOND]) {
    scene.wire(
      [
        [x(year), 8],
        [x(year), bottom],
      ],
      'track dashed',
    );
    scene.text([x(year), -4], String(year), 'red');
  }
  const lives = BORN.map((year, i) => ({
    year,
    wire: scene.wire(
      [
        [x(year), y(i)],
        [x(SECOND), y(i)],
      ],
      i < ILL ? 'curve amber' : 'curve blue',
    ),
    first: i < ILL ? scene.ring([x(FIRST), y(i)], 7, 'red lit') : null,
    second: scene.ring([x(SECOND), y(i)], 7, i < ILL ? 'amber' : 'red lit'),
    i,
  }));
  const names = [
    [1, it`malati da bambini`],
    [NEVER, it`mai raggiunto`],
    [5, it`nati dopo`],
  ].map(([i, text]) => scene.text([x(TO) + 14, y(i) + 5], text, 'start quiet'));
  const steps = [
    it`Nel 1781 il morbillo raggiunge le isole Fær Øer. Alcuni bambini si ammalano e guariscono. In qualche villaggio la malattia non arriva.`,
    it`Per sessantacinque anni nessun caso viene segnalato. Nascono due generazioni che non hanno mai incontrato il morbillo.`,
    it`Nel 1846 la malattia ritorna, e su 7.782 abitanti ne colpisce circa seimila. I vecchi che l’avevano avuta da bambini vengono risparmiati, gli altri vecchi no.`,
  ];
  const YEARS = [FIRST + 3, SECOND - 2, SECOND];
  const show = (k, t) => {
    const now = mix(k ? YEARS[k - 1] : FROM, YEARS[k], t);
    for (const { year, wire, first, second, i } of lives) {
      wire
        .draw([
          [x(year), y(i)],
          [x(Math.max(year, now)), y(i)],
        ])
        .fade(now > year ? 1 : 0);
      first?.fade(now >= FIRST ? 1 : 0);
      second.fade(now >= SECOND ? 1 : 0);
    }
    names.forEach(name => name.fade(k === 2 ? 1 : 0));
  };
  return { scene, steps, show };
}
