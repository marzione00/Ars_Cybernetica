// The functions of the language that work on networks of machines and on the outbreaks that take place in them. The
// fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, stop, whole } from './demands.mjs';
import { degree, grid, hubs, onward, rewired, shield, web } from './network.mjs';
import { carrying, outbreak } from './outbreak.mjs';

const MOST = 2000; // machines in a network
const MOST_LINKS = 40; // for each machine, on average
const FASTEST = 1000; // events in a day

/** Keeps a network or an outbreak for the drawings. */
const keep = (value, { drawn, item }) => {
  drawn.push({ value, item });
  return value;
};
const machines = (n, line) => whole(n, 4, MOST, it`Il numero di macchine`, line);
const rate = (value, what, line) => between(value, 0, FASTEST, what, line);

/** The course of a card that starts from so many machines. */
function course(network, first, { spread, find, warn }, place) {
  const { line, random, spend } = place;
  whole(first, 1, network.size, it`Il numero di macchine colpite all’inizio`, line);
  rate(spread, it`Il ritmo del contagio`, line);
  rate(warn, it`Il ritmo dell’allarme`, line);
  between(find, 1e-3, FASTEST, it`Il ritmo della scoperta`, line);
  spend((network.size + 4 * network.links.length) * COST.link, line);
  return keep(outbreak(network, first, { spread, find, warn }, random), place);
}
function protectedShare([network, share], byLinks, place) {
  between(share, 0, 1, it`La quota di macchine protette`, place.line);
  place.spend(network.size * COST.link, place.line);
  return keep(shield(network, share, byLinks, place.random), place);
}

export const ON_NETWORKS = {
  grid: {
    takes: 'n',
    example: 'grid(400)',
    does: it`una rete di n macchine disposte in righe, ciascuna collegata alle vicine`,
    work([n], place) {
      machines(n, place.line);
      place.spend(2 * n * COST.link, place.line);
      return keep(grid(n), place);
    },
  },
  web: {
    takes: 'nn',
    chance: true,
    example: 'web(400, 4)',
    does: it`una rete di n macchine con collegamenti casuali, k per macchina in media`,
    work([n, k], place) {
      machines(n, place.line);
      between(k, 0, Math.min(MOST_LINKS, n / 4), it`Il numero di collegamenti`, place.line);
      place.spend(n * k * COST.link, place.line);
      return keep(web(n, k, place.random), place);
    },
  },
  hubs: {
    takes: 'nn',
    chance: true,
    example: 'hubs(400, 2)',
    does: it`una rete cresciuta una macchina alla volta: ogni nuova ne sceglie m, di preferenza fra le più collegate`,
    work([n, m], place) {
      machines(n, place.line);
      whole(m, 1, Math.min(MOST_LINKS / 2, Math.floor(n / 4)), it`Il numero di collegamenti`, place.line);
      place.spend(2 * n * m * COST.link, place.line);
      return keep(hubs(n, m, place.random), place);
    },
  },
  rewire: {
    takes: 'gn',
    chance: true,
    example: 'rewire(G, 0.1)',
    does: it`la rete G, dove ogni collegamento viene spostato a caso con probabilità p`,
    work([network, p], place) {
      between(p, 0, 1, it`La probabilità`, place.line);
      if (network.links.length > network.size ** 2 / 8)
        stop(it`La rete ha troppi collegamenti per spostarne altri.`, place.line);
      place.spend(2 * network.links.length * COST.link, place.line);
      return keep(rewired(network, p, place.random), place);
    },
  },
  protect: {
    takes: 'gn',
    chance: true,
    example: 'protect(G, 0.2)',
    does: it`la rete G, dove una quota di macchine scelte a caso non può più essere colpita`,
    work: (given, place) => protectedShare(given, false, place),
  },
  protecthubs: {
    takes: 'gn',
    chance: true,
    example: 'protecthubs(G, 0.2)',
    does: it`come protect, cominciando dalle macchine con più collegamenti`,
    work: (given, place) => protectedShare(given, true, place),
  },
  outbreak: {
    takes: 'gnnn',
    chance: true,
    example: 'outbreak(G, 1, 0.5, 0.25)',
    does: it`il corso di una scheda che parte da m macchine di G, passa lungo ogni collegamento al ritmo b e viene scoperta al ritmo d`,
    work: ([network, first, spread, find], place) => course(network, first, { spread, find, warn: 0 }, place),
  },
  alarm: {
    takes: 'gnnnn',
    chance: true,
    example: 'alarm(G, 1, 0.5, 0.25, 2)',
    does: it`come outbreak; in più, ogni macchina ripulita fa controllare quelle a cui è collegata, al ritmo s`,
    work: ([network, first, spread, find, warn], place) =>
      course(network, first, { spread, find, warn }, place),
  },
  struck: {
    takes: 'e',
    share: true,
    example: 'struck(E)',
    does: it`quota delle macchine colpite nel corso del contagio E, comprese le prime`,
    work: ([course]) => course.amount / course.network.size,
  },
  peak: {
    takes: 'e',
    share: true,
    example: 'peak(E)',
    does: it`quota più alta di macchine colpite nello stesso momento`,
    work: ([course]) => carrying(course).reduce((most, [, n]) => Math.max(most, n), 0) / course.network.size,
  },
  lasts: {
    takes: 'e',
    example: 'lasts(E)',
    does: it`il giorno in cui l’ultima macchina viene ripulita`,
    work: ([course]) => course.end,
  },
  degree: {
    takes: 'g',
    example: 'degree(G)',
    does: it`numero medio di collegamenti di una macchina`,
    work: ([network]) => degree(network),
  },
  onward: {
    takes: 'g',
    example: 'onward(G)',
    does: it`numero medio di altri collegamenti di una macchina raggiunta lungo un collegamento, contando zero quelle protette`,
    work: ([network]) => onward(network),
  },
};
