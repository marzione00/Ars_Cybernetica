// The same card in two networks with as many links: in one each machine exchanges cards with those beside it, in the
// other with machines scattered over the whole island.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { grid, rewired } from '../../system/network.mjs';
import { outbreak } from '../../system/outbreak.mjs';
import { generator } from '../../system/random.mjs';
import { mix } from '../engine/space.mjs';
import { firstOf, pair, struckBy } from './pair.mjs';

const RATES = { spread: 0.25, find: 0.25 };
const DAYS = [0, 6, 12, 18];
const HELD = 40; // machines: an outbreak that has taken hold

export function figure() {
  const course = p =>
    firstOf(
      seed => {
        const random = generator(seed);
        return outbreak(rewired(grid(400), p, random), 1, RATES, random);
      },
      ({ amount }) => amount > HELD,
    );
  const courses = [course(0), course(1)];
  const { scene, sides } = pair(
    it`Due reti con lo stesso numero di collegamenti: fra macchine vicine il contagio avanza come una macchia, fra macchine sparse raggiunge ogni parte in pochi giorni`,
    [it`fra macchine vicine`, it`fra macchine sparse`].map((name, i) => ({
      name,
      network: courses[i].network,
      course: courses[i],
    })),
  );
  const told = day => courses.map(one => whole(struckBy(one, day)));
  const [six, twelve, eighteen] = DAYS.slice(1).map(told);
  const steps = [
    it`Quattrocento macchine e lo stesso numero di collegamenti. In entrambe le reti una sola macchina porta la scheda.`,
    it`Al sesto giorno le macchine raggiunte sono ${six[0]} a sinistra e ${six[1]} a destra.`,
    it`Al dodicesimo sono ${twelve[0]} e ${twelve[1]}. A sinistra le copie nuove nascono soltanto sul bordo della macchia, a destra quasi ovunque.`,
    it`Al diciottesimo sono ${eighteen[0]} e ${eighteen[1]}. Il ritmo di ogni singolo passaggio è rimasto lo stesso nelle due reti.`,
  ];
  const show = (k, t) => {
    const day = mix(DAYS[Math.max(0, k - 1)], DAYS[k], t);
    sides.forEach((side, i) => {
      side.at(day);
      side.write(it`giorno ${whole(Math.round(day))}, macchine colpite: ${whole(struckBy(courses[i], day))}`);
    });
  };
  return { scene, steps, show };
}
