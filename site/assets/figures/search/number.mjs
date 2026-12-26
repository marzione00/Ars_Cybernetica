// The share of stable apparatuses against the number of units, for three strengths of the connections.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { STABLE } from './measured.mjs';

const HUES = { 1: 'blue', 2: 'amber', 3: 'red' };
const STRENGTHS = Object.keys(HUES);
const share = (strength, n) => STABLE[strength].find(([units]) => units === n)[1];

export function figure() {
  const scene = new Sheet(
    it`La quota di apparecchi stabili diminuisce al crescere del numero delle unità, da quasi tutti con due a quasi nessuno con dieci, e tanto più in fretta quanto più forti sono i collegamenti`,
  );
  const at = plot(
    scene,
    { x: [2, 10, it`unità`], y: [0, 1, it`apparecchi stabili`] },
    { x: [2, 4, 6, 8, 10].map(v => [v, whole(v)]), y: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v)]) },
  );
  const parts = STRENGTHS.map(c => [
    scene.wire(STABLE[c].map(at), `curve ${HUES[c]}`),
    ...STABLE[c].map(point => scene.ring(at(point), 4, `${HUES[c]} lit`)),
  ]);
  scene.key(
    [0, 330],
    STRENGTHS.map(c => [HUES[c], it`forza dei collegamenti: ${c}`]),
  );
  const steps = [
    it`Con collegamenti deboli due vasche sono sempre stabili, otto lo sono ${whole(Math.round(100 * share(1, 8)))} volte su cento.`,
    it`Raddoppiando la forza si passa da ${whole(Math.round(100 * share(2, 2)))} su cento con due vasche a ${whole(Math.round(100 * share(2, 4)))} con quattro e a poco più di una con otto.`,
    it`Triplicandola otto vasche sono stabili una volta su mille. Un apparecchio più ricco è più difficile da trovare in ordine.`,
  ];
  const show = (k, t) =>
    parts.forEach((list, i) => list.forEach(part => part.fade(i < k ? 1 : i === k ? (k ? t : 1) : 0)));
  return { scene, steps, show };
}
