// Two ways of seeing a wood, and what the pollen says: species that change together as the parts of an organism,
// or each one on its own account (Clements, 1916; Gleason, 1917; Overpeck, Webb and Webb, 1992).
import { it } from '../../common/i18n.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';

const COLOURS = ['blue', 'blue', 'blue', 'amber', 'amber', 'amber'];
/** The middle of each species along the slope, from the wet end to the dry one. */
export const TOGETHER = [24, 25, 26, 74, 75, 76];
export const ALONE = [10, 34, 52, 28, 66, 88];
export const LATER = [38, 22, 80, 60, 46, 96];
const WIDTHS = [11, 13, 12, 12, 13, 11];
const HEIGHTS = [0.95, 0.75, 0.55, 0.9, 0.7, 0.5];
const bell = (middle, i) => x => HEIGHTS[i] * Math.exp(-(((x - middle) / WIDTHS[i]) ** 2) / 2);

export function figure() {
  const scene = new Sheet(
    it`Sei specie di alberi lungo un pendio, dal fondo umido alla cima asciutta: prima riunite in due gruppi che cambiano insieme, poi ciascuna con il proprio posto, poi spostate ciascuna di una quantità diversa`,
  );
  const at = plot(
    scene,
    { x: [0, 100, it`dal fondo umido alla cima asciutta`], y: [0, 1.1, it`abbondanza`], height: 220 },
    { x: [], y: [] },
  );
  const curves = COLOURS.map(colour => scene.wire([at([0, 0])], `curve ${colour}`));
  const steps = [
    it`Il bosco secondo Clements. Le specie formano due comunità, ciascuna con il proprio territorio, e al confine cambiano tutte insieme.`,
    it`Il bosco secondo Gleason. Ogni specie cresce dove trova l’acqua che le occorre, e le compagne che incontra dipendono dal luogo.`,
    it`Dopo un mutamento del clima ciascuna si sposta per conto proprio. I pollini dell’ultima glaciazione mostrano boschi composti di specie che oggi non vivono insieme in nessun luogo.`,
  ];
  const PLACES = [TOGETHER, ALONE, LATER];
  const show = (k, t) => {
    const from = PLACES[Math.max(0, k - 1)];
    curves.forEach((curve, i) => {
      const middle = mix(from[i], PLACES[k][i], k ? t : 1);
      curve.draw(along(0, 100, bell(middle, i), 70).map(at)).reveal(k ? 1 : t);
    });
  };
  return { scene, steps, show };
}
