// The infections of water fleas brought back from the mud of a pond, with parasites that lived before, together with
// them and after them (Decaestecker and others, 2007).
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const INFECTED = [0.55, 0.65, 0.57];
const [WIDTH, HEIGHT, STEP] = [420, 30, 52];

export function figure() {
  const scene = new Sheet(
    it`La quota media di infezioni: il cinquantacinque per cento con parassiti vissuti prima degli ospiti, il sessantacinque con quelli dello stesso strato di fango, il cinquantasette con quelli vissuti dopo`,
  );
  const names = [it`vissuti prima`, it`dello stesso strato`, it`vissuti dopo`];
  scene.text([-14, -12], it`parassiti`, 'end quiet');
  scene.text([0, -12], it`ospiti infettati`, 'start quiet');
  INFECTED.forEach((share, i) => {
    const y = i * STEP + 4;
    scene.cell([0, y], [WIDTH, HEIGHT], '', 'board');
    scene.cell([0, y], [WIDTH * share, HEIGHT], '', i === 1 ? 'amber' : 'blue');
    scene.text([-14, y + 20], names[i], 'end');
    scene.text([WIDTH + 14, y + 20], percent(share), 'start');
  });
  return { scene };
}
