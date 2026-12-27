// A board that has settled is disturbed: two places in a hundred are inverted. The number of living places comes back to
// where it was; most of the places do not.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { Board } from '../../system/life.mjs';
import { generator } from '../../system/random.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { Patch, living } from './patch.mjs';

const [WIDE, HIGH, SIZE] = [80, 80, 4];
const [LEFT, FOOT, LONG, UP] = [390, 230, 270, 200]; // the curve on the right
const [SOWN, STRUCK, SEED] = [0.4, 0.02, 5];
export const [BLOW, END] = [1500, 3000];
const MOST = 0.1; // the top of the curve; the first generations go beyond it

/** The course of a board: the living places at each generation. at(t) works them out when they are asked for. */
export function course(seed = SEED) {
  const random = generator(seed);
  const board = new Board('square', WIDE, HIGH);
  board.sow(SOWN, random);
  const kept = [living(board)];
  return t => {
    while (kept.length <= t) {
      board.step();
      if (kept.length === BLOW) board.strike(STRUCK, random);
      kept.push(living(board));
    }
    return kept[t];
  };
}
export function figure() {
  const scene = new Sheet(
    it`A sinistra un reticolo con poche forme sparse, a destra la curva dei posti occupati nel tempo: scende verso il tre per cento, sale di colpo quando una parte dei posti viene invertita, e ridiscende allo stesso valore`,
  );
  const patch = new Patch(scene, { wide: WIDE, high: HIGH, size: SIZE, empty: false });
  const at = course();
  const share = t => at(t).length / WIDE / HIGH;
  const spot = t => [LEFT + (LONG * t) / END, FOOT - (UP * Math.min(MOST, share(t))) / MOST];
  scene.wire(
    [
      [LEFT, FOOT - UP],
      [LEFT, FOOT],
      [LEFT + LONG, FOOT],
    ],
    'axis',
  );
  scene.text([LEFT + LONG, FOOT + 22], it`generazioni`, 'end');
  scene.text([LEFT, FOOT - UP - 14], it`posti occupati`, 'start');
  scene.text([LEFT - 8, FOOT - UP + 6], percent(MOST, 0), 'end quiet');
  scene.text([LEFT + LONG / 2, FOOT + 22], whole(BLOW), 'quiet');
  const line = scene.wire([spot(0), spot(1)], 'curve blue');
  const mark = scene.ring(spot(0), 6, 'amber');
  const seen = { until: 0, points: [spot(0)] };
  const draw = t => {
    for (; seen.until < t; seen.until += 10) seen.points.push(spot(seen.until + 10));
    line.draw(seen.points.slice(0, Math.max(2, Math.floor(t / 10) + 1)));
    mark.node.setAttribute(
      'transform',
      `translate(${spot(t)
        .map((v, i) => (v - spot(0)[i]).toFixed(1))
        .join(' ')})`,
    );
  };
  const before = () => new Set(at(BLOW - 1).map(String));
  const steps = [
    it`Un reticolo riempito a caso per quattro decimi. Quasi tutto scompare nelle prime generazioni.`,
    it`Dopo circa ${whole(BLOW)} generazioni restano poche forme, ferme oppure pulsanti. I posti occupati sono il ${percent(share(BLOW - 1))}.`,
    it`Due posti su cento vengono invertiti in un solo istante. Le forme colpite si disfano, e il disordine si propaga alle vicine.`,
    it`Alla fine gli occupati sono di nuovo pochi, il ${percent(share(END))}. In giallo quelli che lo erano anche prima del disturbo.`,
  ];
  const spans = [
    [0, 0],
    [0, BLOW - 1],
    [BLOW - 1, BLOW + 10],
    [BLOW + 10, END],
  ];
  const show = (k, t) => {
    const [from, to] = spans[k];
    const now = Math.round((from + (to - from) * t) / 10) * 10 || 0;
    const moment = Math.min(to, Math.max(from, now));
    const old = k === 3 ? before() : new Set();
    const places = at(moment);
    patch.fill(
      places.filter(one => !old.has(String(one))),
      'blue',
    );
    patch.fill(
      places.filter(one => old.has(String(one))),
      'amber',
    );
    draw(moment);
  };
  return { scene, steps, show };
}
