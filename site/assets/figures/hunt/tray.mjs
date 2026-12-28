// The oranges of Huffaker (1958), a hundred and twenty on a tray: on some of them there are the mites that feed on the
// fruit, on others those that hunt them. The course is that of the forge, week after week.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { inhabited, pursued, pursuit } from '../../system/communities.mjs';
import { generator } from '../../system/random.mjs';
import { Scene } from '../engine/scene.mjs';

const [ACROSS, DEEP, STEP] = [12, 10, 26];
export const RULES = { n: ACROSS * DEEP, reach: 2, chase: 3, spent: 0.7 };
const COURSE = pursuit(RULES, generator(4));
export const weeks = COURSE.weeks;
const [PREY, HUNTED] = [inhabited(weeks), pursued(weeks)];
export const SEEN = [0, 6, 30, 90]; // weeks
/** How many times an orange has been emptied, on average, by the last of these weeks. */
export const EMPTIED =
  weeks
    .slice(1, SEEN[3] + 1)
    .reduce((sum, places, i) => sum + places.filter((kind, k) => !kind && weeks[i][k]).length, 0) / RULES.n;
const COLOURS = ['amber', 'green', 'red'];

export function figure() {
  const scene = new Scene(
    it`Un vassoio con ${whole(RULES.n)} arance: alcune senza acari, altre con gli acari che si nutrono della buccia, altre raggiunte anche dai predatori; il disegno cambia ogni settimana e i tre gruppi restano`,
  );
  scene.board([ACROSS * STEP, DEEP * STEP], STEP);
  const oranges = Array.from({ length: RULES.n }, (_, i) =>
    scene.ball([((i % ACROSS) + 0.5) * STEP, (Math.floor(i / ACROSS) + 0.5) * STEP, 8], 9, 'amber'),
  );
  const told = scene.text([138, -58, 0], '', 'start strong');
  scene.room([200, -120, 0]);
  scene.key(
    [48, 382, 0],
    [
      ['amber', it`arance senza acari`],
      ['green', it`con le prede`],
      ['red', it`con le prede e i predatori`],
    ],
  );
  const steps = [
    it`All’inizio metà delle arance ha gli acari che ne mangiano la buccia, e su una su dieci è arrivato anche il predatore.`,
    it`Dove arriva il predatore le prede finiscono in poche settimane, e l’arancia resta vuota. Prima di finire qualche preda è passata altrove.`,
    it`Dopo ${whole(SEEN[2])} settimane le prede sono su ${whole(PREY[SEEN[2]] * RULES.n)} arance, i predatori su ${whole(HUNTED[SEEN[2]] * RULES.n)}. Un’arancia svuotata viene raggiunta di nuovo dalle prede, e più tardi dai predatori.`,
    it`Dopo ${whole(SEEN[3])} settimane l’inseguimento continua. Le due specie si sono estinte insieme ${whole(EMPTIED)} volte su ciascuna arancia, in media, e sul vassoio nessuna delle due.`,
  ];
  const show = (k, t) => {
    const week = Math.round(k ? SEEN[k - 1] + (SEEN[k] - SEEN[k - 1]) * t : 0);
    oranges.forEach((orange, i) => orange.colour(COLOURS[weeks[week][i]]));
    told.write(it`settimana ${whole(week)}`);
  };
  return { scene, steps, show };
}
