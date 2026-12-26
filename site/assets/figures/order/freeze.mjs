// A network of a hundred lamps in which some can never change, and hold still those that watch them.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { network } from '../../system/lamps.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { freezing } from './model.mjs';

export const WHEN = freezing(network({ n: 100, K: 2, lit: 0.5 }, generator(4)));
const upTo = pass => WHEN.filter(when => when <= pass).length;
const [STEP, SIDE] = [34, 28];
const PASSES = [-1, 0, 1, 3, 100];

export function figure() {
  const scene = new Sheet(
    it`Cento lampade disposte in un rettangolo: prima si fermano quelle con una regola costante, poi quelle che le osservano, e così di seguito, finché ne restano libere poche`,
  );
  const cells = WHEN.map((_, i) =>
    scene.cell([(i % 20) * STEP * 0.84, Math.floor(i / 20) * STEP], [SIDE - 2, SIDE]),
  );
  const told = scene.text([0, 5 * STEP + 26], '', 'start');
  scene.room([560, 5 * STEP + 40]);
  const steps = [
    it`Cento lampade, ciascuna con due lampade da osservare e una regola scelta a caso.`,
    it`${whole(upTo(0))} hanno ricevuto una regola costante. Dal primo rintocco non cambieranno più.`,
    it`Chi ne osserva una vede sempre lo stesso stato. Per ${whole(upTo(1) - upTo(0))} lampade ciò basta a rendere costante anche la propria risposta.`,
    it`Il gelo si propaga di osservatore in osservatore. Dopo altri due passaggi le lampade ferme sono ${whole(upTo(3))}.`,
    it`Quando nessun’altra può fermarsi le lampade immobili sono ${whole(upTo(100))}. Le ${whole(100 - upTo(100))} rimanenti possono cambiare, e sono divise in gruppi che non comunicano più.`,
  ];
  const show = (k, t) => {
    WHEN.forEach((when, i) => {
      const old = k > 0 && when <= PASSES[k - 1];
      const fresh = when <= PASSES[k] && !old;
      cells[i]
        .colour(old ? 'teal' : fresh ? 'blue' : 'amber')
        .fade(fresh ? 0.3 + 0.7 * t : k ? (old ? 0.8 : 0.45) : 0.45);
    });
    told.write(it`lampade ferme: ${whole(upTo(PASSES[k]))}`);
  };
  return { scene, steps, show };
}
