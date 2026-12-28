// The paradox of enrichment (Rosenzweig, 1971): the fewest and the most goats of the cycle, against the goats for which
// there is grass. The scale is logarithmic, so that a tenth is as visible as ten times as much.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { BORDER, NEEDED, extremes } from './model.mjs';

const ROOMS = Array.from({ length: 27 }, (_, i) => 150 + 25 * i);
export const ENDS = ROOMS.map(room => ({ room, ...extremes(room) }));
/** The grass at which the fewest goats of a cycle become less than two. */
export const LOST = ENDS.find(({ least }) => least < 2).room;
const [LOW, HIGH] = [0.3, 1000];

export function figure() {
  const scene = new Sheet(
    it`Il minimo e il massimo delle capre secondo quante ne nutrirebbe l’erba: un solo valore, ${whole(NEEDED)}, fino a ${whole(BORDER)}, poi due rami che si allontanano finché il minimo scende sotto le due capre`,
  );
  const height = value => Math.log10(Math.max(LOW, value));
  const at = plot(
    scene,
    {
      x: [150, 800, it`capre per le quali c’è erba`],
      y: [height(LOW), height(HIGH), it`capre presenti, scala logaritmica`],
      height: 290,
    },
    {
      x: [200, 300, 400, 500, 600, 700, 800].map(v => [v, whole(v)]),
      y: [1, 10, 100, 1000].map(v => [height(v), whole(v)]),
    },
  );
  const branch = (kind, colour) =>
    scene.wire(
      ENDS.map(end => at([end.room, height(end[kind])])),
      `curve ${colour}`,
    );
  const danger = scene.tile(
    [at([150, height(LOW)]), at([800, height(LOW)]), at([800, height(2)]), at([150, height(2)])],
    'red',
  );
  const [most, least] = [branch('most', 'teal'), branch('least', 'amber')];
  const mark = scene.wire([at([150, height(LOW)]), at([150, height(HIGH)])], 'curve blue dashed');
  scene.key(
    [0, 362],
    [
      ['teal', it`il massimo del ciclo`],
      ['amber', it`il minimo del ciclo`],
      ['red', it`meno di due capre`],
    ],
  );
  const steps = [
    it`Finché l’erba basta per meno di ${whole(BORDER)} capre il massimo e il minimo coincidono. Ogni aumento dell’erba si traduce in altri cani, e le capre restano ${whole(NEEDED)}.`,
    it`Oltre quel punto comincia l’oscillazione. Con erba per 400 capre, quella di Dione, il numero va da ${whole(extremes(400).least)} a ${whole(extremes(400).most)}.`,
    it`Con erba per 600 il minimo è di ${number(extremes(600).least, 1)} capre, e oltre ${whole(LOST)} scende sotto le due. Il pascolo più ricco è quello in cui le capre rischiano di scomparire.`,
  ];
  const REACHED = [BORDER, 400, 800];
  const show = (k, t) => {
    danger.fade(k === 2 ? 0.3 : 0);
    const room = mix(k ? REACHED[k - 1] : 150, REACHED[k], t);
    mark.shift([at([room, 0])[0] - at([150, 0])[0], 0]);
    const seen = ENDS.filter(end => end.room <= room + 1e-6);
    for (const [line, kind] of [
      [most, 'most'],
      [least, 'least'],
    ])
      line.draw(seen.map(end => at([end.room, height(end[kind])]))).fade(seen.length > 1 ? 1 : 0);
  };
  return { scene, steps, show };
}
