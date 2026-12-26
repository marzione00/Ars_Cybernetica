// The first hours of the homeostat: the levels go beyond the limit, the selectors jump, and rest arrives.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { EARLY, drawing } from './course.mjs';

export function figure() {
  const scene = new Sheet(
    it`I livelli di quattro vasche nelle prime dieci ore: alcuni raggiungono il limite, i selettori scattano, e dopo pochi tentativi tutti ritornano verso lo zero`,
  );
  const until = drawing(scene, 0, 10);
  const steps = [
    it`Le vasche sono collegate a caso. I livelli si allontanano dallo zero, e due raggiungono il limite entro la prima ora.`,
    it`I selettori di quelle vasche scattano, ciascuno per proprio conto, e un’ora dopo un altro li imita. Ogni cerchio segna un cambiamento.`,
    it`Dopo ${EARLY.length} cambiamenti i collegamenti sono tali che ogni scostamento si riduce. Da quel momento nessun selettore si muove più.`,
  ];
  const ENDS = [1, 2.5, 10];
  const show = (k, t) => until((k ? ENDS[k - 1] : 0) + (ENDS[k] - (k ? ENDS[k - 1] : 0)) * t);
  return { scene, steps, show };
}
