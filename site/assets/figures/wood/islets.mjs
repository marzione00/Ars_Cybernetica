// How many species live on an islet: arrivals fall and disappearances grow with their number, and the two lines cross
// (MacArthur and Wilson, 1967).
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';

const SHORE = 60; // species that could arrive from the shore
const [ARRIVING, LEAVING] = [12, 9]; // species a year, on an empty islet and on a full one
export const arrivals = (species, share = 1) => share * ARRIVING * (1 - species / SHORE);
export const departures = species => LEAVING * (species / SHORE);
/** Where the two lines cross, for an islet that receives a share of the arrivals. */
export const balance = (share = 1) => (SHORE * share * ARRIVING) / (share * ARRIVING + LEAVING);
/** The number of species after some years, from any beginning. */
export const after = (start, years, share = 1) =>
  balance(share) + (start - balance(share)) * Math.exp((-(share * ARRIVING + LEAVING) / SHORE) * years);

export function figure() {
  const scene = new Sheet(
    it`Specie che arrivano e specie che scompaiono in un anno, secondo quante ne vivono già sull’isolotto: la prima linea scende, la seconda sale, e si incrociano a ${whole(balance())} specie`,
  );
  const at = plot(
    scene,
    { x: [0, SHORE, it`specie presenti sull’isolotto`], y: [0, 12, it`specie all’anno`] },
    { x: [0, 10, 20, 30, 40, 50, 60].map(v => [v, whole(v)]), y: [0, 3, 6, 9, 12].map(v => [v, whole(v)]) },
  );
  const ends = f => [0, SHORE].map(s => at([s, f(s)]));
  const lines = [
    scene.wire(
      ends(s => arrivals(s)),
      'curve blue',
    ),
    scene.wire(ends(departures), 'curve red'),
  ];
  const spot = scene.ring(at([0, 0]), 8, 'amber lit');
  scene.key(
    [0, 330],
    [
      ['blue', it`specie che arrivano`],
      ['red', it`specie che scompaiono`],
      ['amber', it`le specie presenti`],
    ],
  );
  const steps = [
    it`Un isolotto svuotato riceve molte specie nuove. Quante più ne ospita, tanto più spesso chi arriva è di una specie già presente, e la linea scende.`,
    it`Ogni specie ha una probabilità di scomparire, e con molte specie ne scompaiono di più. Dove le due linee si incrociano il numero smette di cambiare, a ${whole(balance())}.`,
    it`Partendo da un numero troppo alto si ritorna allo stesso punto. Anche nel punto di arrivo ogni anno scompaiono ${number(departures(balance()), 1)} specie, e altrettante ne prendono il posto.`,
  ];
  const show = (k, t) => {
    lines[1].fade(k ? 1 : 0.25);
    const [from, to] = [
      [0, after(0, 2)],
      [after(0, 2), balance()],
      [56, balance()],
    ][k];
    const species = mix(from, to, t);
    spot.shift([at([species, 0])[0] - at([0, 0])[0], 0]);
  };
  return { scene, steps, show };
}
