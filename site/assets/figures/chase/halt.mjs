// How many of a thousand pairs of species are still running after so many generations.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { RUNNING } from './measured.mjs';

const HUES = { 2: 'red', 8: 'amber', 16: 'blue' };
const LINKS = Object.keys(HUES);

export function figure() {
  const scene = new Sheet(
    it`La quota delle coppie di specie ancora in corsa: con C uguale a uno quasi tutte si fermano entro cinquecento generazioni, con C uguale a otto quelle con K uguale a due non si fermano mai`,
  );
  const at = plot(
    scene,
    { x: [0, 1000, it`generazioni`], y: [0, 1, it`coppie ancora in corsa`] },
    {
      x: [0, 250, 500, 750, 1000].map(v => [v, whole(v)]),
      y: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v)]),
    },
  );
  const curves = [1, 8].map(C =>
    LINKS.map(K =>
      scene.wire(
        RUNNING[C][K].map((share, i) => at([100 * i, share])),
        `curve ${HUES[K]}`,
      ),
    ),
  );
  scene.key(
    [0, 330],
    LINKS.map(K => [HUES[K], it`K = ${K}`]),
  );
  const told = scene.text(at([1000, 1.05]), 'C = 1', 'end quiet');
  const steps = [
    it`Ogni carattere risente di un solo carattere dell’altra specie. Quasi tutte le coppie si fermano entro mille generazioni, e tanto prima quanto maggiore è K. Dopo duecento generazioni è ancora in corsa il ${percent(RUNNING[1][16][2])} di quelle con K = 16 e il ${percent(RUNNING[1][2][2])} di quelle con K = 2.`,
    it`Ogni carattere risente di otto caratteri dell’altra. Con K = 2 nessuna delle mille coppie si è fermata, con K = 16 lo ha fatto la maggior parte.`,
  ];
  const show = (k, t) => {
    curves.forEach((list, i) => list.forEach(line => line.fade(k === i ? (k ? t : 1) : k ? 0.2 : 0)));
    told.write(it`C = ${k ? 8 : 1}`);
  };
  return { scene, steps, show };
}
