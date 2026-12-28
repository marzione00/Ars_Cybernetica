// Four beaches: flat, rippled by the water, with a castle, and with a castle that somebody keeps up (Lovelock, 1979).
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';

const WIDTH = 520;
const GROUND = 150;
const PARTS = 260;
const TOWERS = [
  [170, 214, 74],
  [214, 306, 40],
  [306, 350, 74],
  [240, 280, 96],
];
const ripple = x => 9 * Math.max(0, Math.sin(x / 15)) ** 2;
const castle = x => Math.max(0, ...TOWERS.map(([from, to, high]) => (x >= from && x <= to ? high : 0)));
/** What the tide leaves: the towers slide outwards and come down. */
const worn = x => 34 * Math.exp(-(((x - 260) / 92) ** 2));
const beach = height => [
  [0, GROUND + 60],
  ...Array.from({ length: PARTS + 1 }, (_, i) => {
    const x = (i * WIDTH) / PARTS;
    return [x, GROUND - height(x)];
  }),
  [WIDTH, GROUND + 60],
];

export function figure() {
  const scene = new Sheet(
    it`Una spiaggia in sezione, in quattro stati: liscia, increspata dalle onde, con un castello di sabbia, e con il castello che la marea consuma e qualcuno ricostruisce`,
  );
  const sand = scene.tile(beach(castle), 'amber');
  scene.text([0, GROUND + 92], it`sabbia`, 'start quiet');
  const steps = [
    it`Una spiaggia liscia non racconta nulla. La sabbia ha raggiunto lo stato in cui nessun granello ha motivo di muoversi.`,
    it`Le increspature sono regolari, e si formano da sole. Le mantengono il vento e l’acqua finché si muovono, come il calore mantiene le celle nella padella del capitolo 3.`,
    it`Un castello non si forma da solo. Chi lo trova sa che qualcuno è passato di lì, anche se la spiaggia è deserta.`,
    it`La marea lo consuma. Se dopo molte maree è ancora in piedi, chi lo costruisce non se n’è andato. L’aria della Terra è in questo stato.`,
  ];
  const show = (k, t) => {
    const blend = (a, b, share) => sand.draw(beach(x => mix(a(x), b(x), share)));
    if (k === 0)
      blend(
        () => 0,
        () => 0,
        1,
      );
    else if (k === 1) blend(() => 0, ripple, t);
    else if (k === 2) blend(ripple, castle, t);
    else blend(castle, worn, 1 - Math.abs(2 * t - 1));
  };
  return { scene, steps, show };
}
