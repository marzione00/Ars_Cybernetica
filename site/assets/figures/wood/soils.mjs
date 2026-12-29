// The soil of a lava flow from its first century to its millionth year: the nitrogen gathered by the microbes, the
// phosphorus taken away by the rains, and the wood that needs both (after Walker and Syers, 1976).
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const GATHERED = 3000; // years in which most of the nitrogen is gathered
const LOST = 400000; // years in which most of the phosphorus is lost
const nitrogen = age => 1 - Math.exp(-age / GATHERED);
const phosphorus = age => Math.exp(-age / LOST);
/** The wood that the scarcer of the two allows. */
const wood = age => 1 / (1 / nitrogen(age) + 1 / phosphorus(age) - 1);
const [YOUNG, OLD] = [2, 6.6]; // powers of ten, in years
export const BEST = along(YOUNG, OLD, v => wood(10 ** v), 460).reduce((a, b) => (b[1] > a[1] ? b : a));

export function figure() {
  const scene = new Sheet(
    it`L’azoto e il fosforo di un suolo e il bosco che vi può crescere, da cento anni a quattro milioni: l’azoto aumenta per primo, il fosforo diminuisce, e il bosco è massimo quando nessuno dei due è scarso`,
  );
  const at = plot(
    scene,
    { x: [YOUNG, OLD, it`età del suolo, in anni`], y: [0, 100, it`rispetto al massimo, %`] },
    {
      x: [2, 3, 4, 5, 6].map(v => [v, whole(10 ** v)]),
      y: [0, 25, 50, 75, 100].map(v => [v, whole(v)]),
    },
  );
  const line = (f, name) => scene.wire(along(YOUNG, OLD, v => 100 * f(10 ** v), 120).map(at), name);
  const lines = [line(nitrogen, 'curve teal'), line(phosphorus, 'curve amber'), line(wood, 'curve green')];
  const best = scene.ring(at([BEST[0], 100 * BEST[1]]), 7, 'green lit');
  scene.key(
    [0, 330],
    [
      ['teal', it`azoto`],
      ['amber', it`fosforo`],
      ['green', it`bosco`],
    ],
  );
  const steps = [
    it`Nella lava non vi è azoto. Lo prendono dall’aria alcuni microbi, e nel suolo si accumula in migliaia di anni.`,
    it`Il fosforo è tutto nella roccia di partenza. Le piogge ne portano via una parte, un’altra si chiude in minerali insolubili, e dopo un milione di anni ne resta poco.`,
    it`Il bosco è massimo fra i diecimila e i centomila anni, quando nessuno dei due è scarso. Poi declina, se nessuna eruzione, frana o ghiacciaio porta in superficie roccia nuova.`,
  ];
  const show = (k, t) => {
    lines.forEach((one, i) => one.fade(i <= k ? 1 : 0).reveal(i === k ? t : 1));
    best.fade(k === 2 && t > 0.6 ? 1 : 0);
  };
  return { scene, steps, show };
}
