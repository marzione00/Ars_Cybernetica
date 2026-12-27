// The course of an epidemic of Kermack and McKendrick, worked out by the program of the chapter: it turns when the
// machines that can still be struck are as many as the threshold.
import { it } from '../../common/i18n.mjs';
import { number, percent } from '../../common/numbers.mjs';
import { compile } from '../../system/compile.mjs';
import { run } from '../../system/run.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { plot } from '../engine/plot.mjs';

const [RATIO, FIND, DAYS] = [2, 0.25, 60];
const PROGRAM = `state x = 1 - 1 / 400; state y = 1 / 400;
x' = -${RATIO * FIND} * x * y; y' = ${RATIO * FIND} * x * y - ${FIND} * y; run ${DAYS};`;

/** The days, with the shares of machines that can be struck, that carry the card, that have been cleaned. */
export function epidemic() {
  const { frames } = run(compile(PROGRAM));
  return frames.map(({ t, values }) => {
    const [x, y] = ['x', 'y'].map(name => values.get(name));
    return { t, x, y, z: 1 - x - y };
  });
}
export function figure() {
  const list = epidemic();
  const peak = list.reduce((best, one, i) => (one.y > list[best].y ? i : best), 0);
  const scene = new Sheet(
    it`Tre curve nel tempo: le macchine vulnerabili diminuiscono, quelle colpite salgono e poi scendono, quelle ripulite aumentano fino a fermarsi`,
  );
  const at = plot(
    scene,
    { x: [0, DAYS, it`giorni`], y: [0, 1, it`quota delle macchine`] },
    { x: [0, 15, 30, 45, 60].map(v => [v, String(v)]), y: [0, 0.5, 1].map(v => [v, percent(v, 0)]) },
  );
  const cursor = scene.wire(
    [
      [0, 0],
      [0, 0],
    ],
    'track dashed',
  );
  const curves = [
    ['x', 'blue', it`vulnerabili`, 20, -14],
    ['y', 'red', it`colpite`, 31, -14],
    ['z', 'amber', it`ripulite`, 48, -14],
  ].map(([name, colour, title, day, dy]) => {
    const near = list.find(({ t }) => t >= day);
    const [x, y] = at([near.t, near[name]]).map((v, i) => v + (i ? 0 : 6));
    return {
      name,
      wire: scene.wire([[0, 0]], 'curve ' + colour),
      title: scene.text([x, y + dy], title, colour + ' start'),
    };
  });
  const last = list.at(-1);
  const steps = [
    it`Una macchina su quattrocento porta la scheda. Le altre sono tutte vulnerabili, e ciascuna macchina colpita ne colpisce in media altre due.`,
    it`Il numero delle macchine colpite sale fino al giorno ${number(list[peak].t, 0)}. In quel momento le vulnerabili si sono ridotte alla metà, cioè a una su R.`,
    it`Da allora ogni macchina colpita ne trova in media meno di una da colpire, e il contagio si ritira benché nulla sia cambiato nella scheda o nella sorveglianza.`,
    it`Alla fine il ${percent(last.x, 0)} delle macchine non è mai stato colpito. La scheda è scomparsa prima di averle raggiunte.`,
  ];
  const ENDS = [0, peak, Math.round((peak + list.length) / 2), list.length - 1];
  const show = (k, t) => {
    const to = Math.max(1, Math.round(mix(k ? ENDS[k - 1] : 0, ENDS[k], t)));
    for (const { name, wire, title } of curves) {
      wire.draw(list.slice(0, to + 1).map(one => at([one.t, one[name]])));
      title.fade(k === 0 ? 0 : k === 1 && name === 'z' ? 0 : 1);
    }
    cursor.draw([at([list[peak].t, 0]), at([list[peak].t, 1])]).fade(k > 1 || (k === 1 && t === 1) ? 1 : 0);
  };
  return { scene, steps, show };
}
