// How long one waits for a success that comes with the same probability at every attempt.
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { GROUPS } from './measured.mjs';

const MOST = 12;
const CASES = [
  { n: 4, colour: 'blue' },
  { n: 8, colour: 'red' },
];
export const waiting = (p, k) => (1 - p) ** k;

export function figure() {
  const scene = new Sheet(
    it`La probabilità di non avere ancora trovato collegamenti stabili dopo un certo numero di tentativi: con quattro vasche scende sotto un centesimo entro nove, con otto è ancora superiore a otto decimi dopo dodici`,
  );
  const at = plot(
    scene,
    { x: [0, MOST, it`tentativi`], y: [0, 1, it`probabilità di non avere ancora trovato`] },
    { x: [0, 2, 4, 6, 8, 10, 12].map(v => [v, whole(v)]), y: [0, 0.5, 1].map(v => [v, percent(v)]) },
  );
  const parts = CASES.map(({ n, colour }) => {
    const points = Array.from({ length: MOST + 1 }, (_, k) => at([k, waiting(GROUPS[n], k)]));
    return [
      scene.wire(points, `curve ${colour}`),
      ...points.map(point => scene.ring(point, 4, `${colour} lit`)),
    ];
  });
  scene.key(
    [0, 330],
    CASES.map(({ n, colour }) => [colour, it`${n} vasche`]),
  );
  const steps = CASES.map(({ n }) =>
    n === 4
      ? it`Con quattro vasche un tentativo riesce ${whole(Math.round(100 * GROUPS[n]))} volte su cento. Ne occorrono in media ${number(1 / GROUPS[n], 1)}, e dopo cinque la probabilità di non avere ancora trovato è del ${percent(waiting(GROUPS[n], 5))}.`
      : it`Con otto vasche riesce poco più di una volta su cento. Ne occorrono in media ${whole(Math.round(1 / GROUPS[n]))}, e dopo dodici la ricerca è quasi al punto di partenza.`,
  );
  const show = (k, t) =>
    parts.forEach((list, i) => list.forEach(part => part.fade(i < k ? 0.5 : i === k ? (k ? t : 1) : 0)));
  return { scene, steps, show };
}
