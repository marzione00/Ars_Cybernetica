// The course of the homeostat of four units that two figures show: from the first connections to the first stable ones,
// and after somebody has reversed the pipes of the first tank.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { homeostat } from '../../system/homeostat.mjs';
import { plot } from '../contagion/plot.mjs';

const HUES = ['blue', 'amber', 'teal', 'red'];
export const TURNED = 100;
const run = homeostat({ n: 4, strength: 2, joined: 1, turned: TURNED }, 140, generator(1));
/** The jumps before the reversal, and those after it. */
export const EARLY = run.jumps.filter(({ t }) => t <= TURNED);
export const LATE = run.jumps.filter(({ t }) => t > TURNED);

/** The levels between two hours, one curve for each tank, with a mark for each jump. */
export function drawing(scene, from, to) {
  const at = plot(
    scene,
    { x: [from, to, it`ore`], y: [-1.6, 1.6, it`scostamento dei livelli`] },
    {
      x: Array.from({ length: 6 }, (_, i) => from + ((to - from) * i) / 5).map(v => [v, whole(v)]),
      y: [-1, 0, 1].map(v => [v, number(v, 0)]),
    },
  );
  for (const v of [-1, 1]) scene.wire([at([from, v]), at([to, v])], 'track dashed');
  const lines = HUES.map(colour => scene.wire([at([from, 0])], `curve ${colour}`));
  const jumps = run.jumps
    .filter(({ t }) => t >= from && t <= to)
    .map(({ t, unit }) => ({ t, mark: scene.ring(at([t, 1.42 - 0.12 * unit]), 4, `${HUES[unit]} lit`) }));
  const until = time => {
    const rows = run.levels.map((levels, i) => [i / 2, levels]).filter(([t]) => t >= from && t <= time);
    lines.forEach((line, i) => line.draw(rows.map(([t, levels]) => at([t, levels[i]]))));
    for (const { t, mark } of jumps) mark.fade(t <= time ? 1 : 0);
  };
  return until;
}
