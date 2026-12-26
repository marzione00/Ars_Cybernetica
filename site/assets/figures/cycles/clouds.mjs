// The loop that was to join the plankton to the clouds, and the link that nobody has been able to confirm.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDE, HIGH] = [160, 48];
const PLACES = [
  [0, 0],
  [240, 0],
  [480, 0],
  [360, 150],
  [120, 150],
];

export function figure() {
  const scene = new Sheet(
    it`Un anello di cinque caselle: la luce e il calore, il plancton, il gas di zolfo, i grani su cui si formano le gocce, le nuvole; ogni freccia ha un segno, e due frecce sono cerchiate perché le misure non le hanno confermate`,
  );
  const names = [it`luce e calore`, it`plancton`, it`gas di zolfo`, it`grani per le gocce`, it`nuvole`];
  const cells = PLACES.map((at, i) => scene.cell(at, [WIDE, HIGH], names[i], i ? 'blue' : 'amber'));
  const ways = [
    [[166, 24], [234, 24], '+'],
    [[406, 24], [474, 24], '+'],
    [[530, 54], [470, 144], '+'],
    [[354, 174], [286, 174], '+'],
    [[170, 144], [110, 54], '−'],
  ].map(([from, to, sign]) => [
    scene.arrow(from, to, `arrow ${sign === '+' ? 'blue' : 'red'}`),
    scene.text([(from[0] + to[0]) / 2 + (from[1] === to[1] ? 0 : 16), (from[1] + to[1]) / 2 - 10], sign),
  ]);
  const doubts = [scene.ring([200, 24], 26, 'red lit'), scene.ring([500, 99], 26, 'red lit')];
  const steps = [
    it`Più luce e più calore, più plancton. Il plancton emette un gas che contiene zolfo, e dal gas si formano i grani intorno ai quali si raccolgono le gocce.`,
    it`Più grani, nuvole più bianche. Le nuvole rimandano la luce e raffreddano il mare. Un solo segno negativo chiude un anello che corregge.`,
    it`Nelle misure due legami non hanno retto. In un mare più caldo il plancton può diminuire, e i grani provengono in gran parte da altre sorgenti. Un anello vale quanto il suo legame più debole.`,
  ];
  const show = (k, t) => {
    ways.forEach((parts, i) => {
      const seen = k > 0 || i < 3;
      parts.forEach(part => part.fade(k === 0 ? (seen ? 1 : 0) : k === 1 && i > 2 ? t : 1));
    });
    cells.forEach((cell, i) => cell.fade(k || i < 4 ? 1 : 0));
    doubts.forEach(one => one.fade(k === 2 ? t : 0));
  };
  return { scene, steps, show };
}
