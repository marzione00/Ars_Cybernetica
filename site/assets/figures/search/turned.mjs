// The same homeostat when the pipes of the first tank are reversed: it finds other connections, and rest again.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { LATE, drawing } from './course.mjs';

export function figure() {
  const scene = new Sheet(
    it`I livelli delle quattro vasche prima e dopo la centesima ora, quando i tubi di una vengono invertiti: un disturbo li porta oltre il limite, i selettori scattano e la stabilità ritorna`,
  );
  const until = drawing(scene, 90, 140);
  const steps = [
    it`Alla centesima ora il meccanico inverte i tubi che partono dalla prima vasca. Per qualche tempo nulla lo rivela, poiché i livelli sono vicini allo zero.`,
    it`Un piccolo scostamento cresce, e alla ${whole(LATE[0].t)}ª ora un livello supera il limite. I selettori riprendono a scattare.`,
    it`Dopo ${LATE.length} cambiamenti le vasche sono di nuovo stabili, con i tubi ancora invertiti. Due errori si compensano, e nessuno ha corretto il primo.`,
  ];
  const ENDS = [105, 109, 140];
  const show = (k, t) => until((k ? ENDS[k - 1] : 90) + (ENDS[k] - (k ? ENDS[k - 1] : 90)) * t);
  return { scene, steps, show };
}
