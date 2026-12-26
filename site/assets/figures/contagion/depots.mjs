// The same network with a few machines that have a great many links, protected in two ways: forty machines chosen by
// chance, or the forty with most links.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { hubs, onward, shield } from '../../system/network.mjs';
import { outbreak } from '../../system/outbreak.mjs';
import { generator } from '../../system/random.mjs';
import { mix } from '../engine/space.mjs';
import { firstOf, pair } from './pair.mjs';

const RATES = { spread: 0.25, find: 0.25 };
const SHARE = 0.1;

export function figure() {
  const bare = hubs(400, 2, generator(2));
  const most = Math.max(...bare.neighbours.map(({ length }) => length));
  const courses = [false, true].map(byLinks => {
    const network = shield(bare, SHARE, byLinks, generator(9));
    const wanted = byLinks ? 2 : 100;
    return firstOf(
      seed => outbreak(network, 1, RATES, generator(seed)),
      ({ amount }) => amount >= wanted,
    );
  });
  const { scene, sides } = pair(
    it`Una rete con poche macchine assai collegate: proteggendo quaranta macchine a caso il contagio la percorre, proteggendo le quaranta più collegate si spegne subito`,
    [it`quaranta a caso`, it`le quaranta più collegate`].map((name, i) => ({
      name,
      network: courses[i].network,
      course: courses[i],
    })),
  );
  const steps = [
    it`La rete ha quattrocento macchine e in media quattro collegamenti ciascuna, distribuiti in modo assai disuguale: la più collegata ne ha ${whole(most)}. I cerchi tratteggiati indicano le macchine protette.`,
    it`Una macchina raggiunta lungo un collegamento ne ha in media altri ${number(onward(courses[0].network), 1)} a sinistra e ${number(onward(courses[1].network), 1)} a destra. Le più collegate vengono raggiunte più facilmente, e colpiscono più delle altre.`,
    it`Alla fine le macchine colpite sono ${whole(courses[0].amount)} a sinistra e ${whole(courses[1].amount)} a destra. La scheda, i ritmi e la rete sono gli stessi.`,
  ];
  const show = (k, t) =>
    sides.forEach((side, i) => {
      const day = k < 1 ? 0 : mix(0, courses[i].end, k === 1 ? t / 2 : 0.5 + t / 2);
      side.at(day);
      side.write(it`macchine colpite: ${whole(courses[i].struck.filter(at => at <= day).length)}`);
    });
  return { scene, steps, show };
}
