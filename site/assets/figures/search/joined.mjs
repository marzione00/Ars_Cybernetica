// The share of stable apparatuses against how many of the possible connections exist (Gardner and Ashby, 1970).
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { JOINED } from './measured.mjs';

const HUES = { 4: 'blue', 8: 'amber', 12: 'red' };
const UNITS = Object.keys(HUES);

export function figure() {
  const scene = new Sheet(
    it`La quota di apparecchi stabili al crescere della quota di collegamenti presenti: con quattro unità diminuisce con gradualità, con dodici crolla fra un decimo e tre decimi`,
  );
  const at = plot(
    scene,
    { x: [0, 1, it`collegamenti presenti`], y: [0, 1, it`apparecchi stabili`] },
    {
      x: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v)]),
      y: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v)]),
    },
  );
  const lines = UNITS.map(n =>
    scene.wire(
      JOINED[n].map((share, i) => at([i / 10, share])),
      `curve ${HUES[n]}`,
    ),
  );
  scene.key(
    [0, 330],
    UNITS.map(n => [HUES[n], it`${n} unità`]),
  );
  const steps = [
    it`Con quattro unità ogni collegamento in più toglie un poco di stabilità. Quando sono presenti tutti ne rimane il ${percent(JOINED[4][10])}.`,
    it`Con otto la discesa è più rapida, e a metà dei collegamenti la stabilità è già rara.`,
    it`Con dodici vi è quasi una soglia. Al dieci per cento dei collegamenti sono stabili ${percent(JOINED[12][1])} degli apparecchi, al trenta per cento il ${percent(JOINED[12][3])}.`,
  ];
  const show = (k, t) => lines.forEach((line, i) => line.fade(i < k ? 1 : i === k ? (k ? t : 1) : 0));
  return { scene, steps, show };
}
