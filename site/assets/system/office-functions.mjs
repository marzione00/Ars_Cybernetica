// The functions of the language that describe an office of detectors, what passes in front of it and the course of its
// service. The fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, stop, whole } from './demands.mjs';
import { MEMORY, TRIAL, inState, service } from './office.mjs';
import { Office, Traffic } from './values.mjs';

const MOST = 1000; // detectors in an office
const MOST_DAYS = 2000;
const LONGEST = 1e6; // days of life
const OFTEN = 20; // times a day, for a card or for the strangers
const COPIES = 1000; // of a stranger, in a day

/** The days on which the measures are taken: the second half, when the first trials have long been over. */
const late = ({ days }) => Math.floor(days / 2);
const settled = watch => watch.states.slice(late(watch));
const mean = list => (list.length ? list.reduce((sum, value) => sum + value, 0) / list.length : 0);
const share = (watch, state) => mean(settled(watch).map(places => inState(places, state) / places.length));
const visitsOf = ({ visits }, { items }) => {
  const cards = new Set(items);
  return visits.filter(({ card }) => cards.has(card));
};
/** The work of a service, by excess: every place may receive a new detector every day. */
function work({ n }, { own, copies, visits }, days) {
  const strangers = visits.reduce((sum, { rate }) => sum + rate, 0);
  const drawn = own.length * (1 + copies) + visits.reduce((sum, { rate, copies: m }) => sum + rate * m, 0);
  return days * (n * (3 * own.length + 2 * strangers + 4) + drawn * COST.change);
}

export const ON_OFFICES = {
  office: {
    takes: 'nnnn',
    example: 'office(100, 8, 4, 14)',
    does: it`un ufficio di n rilevatori con soglia r: ciascuno resta in prova T giorni e in servizio V in media`,
    work([n, r, trial, life], { line }) {
      whole(n, 1, MOST, it`Il numero di rilevatori`, line);
      whole(r, 1, 32, it`La soglia`, line);
      whole(trial, 1, MOST_DAYS, it`Il numero di giorni di prova`, line);
      between(life, 1, LONGEST, it`Il numero di giorni di servizio`, line);
      return new Office({ n, r, trial, life, threshold: 1, places: 0 });
    },
  },
  patience: {
    takes: 'on',
    example: 'patience(U, 3)',
    does: it`l’ufficio U, dove un rilevatore dà l’allarme se riconosce almeno k copie in un giorno`,
    work([{ rules }, threshold], { line }) {
      whole(threshold, 1, COPIES, it`Il numero di copie`, line);
      return new Office({ ...rules, threshold });
    },
  },
  memory: {
    takes: 'on',
    example: 'memory(U, 10)',
    does: it`l’ufficio U, dove al massimo m rilevatori che hanno trovato un’estranea vengono conservati`,
    work([{ rules }, places], { line }) {
      whole(places, 0, rules.n, it`Il numero di posti per la memoria`, line);
      return new Office({ ...rules, places });
    },
  },
  traffic: {
    takes: 'sn',
    example: 'traffic(S, 0.5)',
    does: it`il passaggio delle schede di S, ciascuna in a copie al giorno in media`,
    work([{ items, length }, copies], { line }) {
      between(copies, 0, OFTEN, it`Il numero di copie al giorno`, line);
      return new Traffic({ own: items, length, copies, renewal: 0, visits: [] });
    },
  },
  renew: {
    takes: 'pn',
    example: 'renew(P, 0.01)',
    does: it`il passaggio P, dove ogni giorno una quota c delle schede proprie viene sostituita da schede nuove`,
    work([{ passing }, renewal], { line }) {
      between(renewal, 0, 1, it`La quota di schede sostituite`, line);
      return new Traffic({ ...passing, renewal });
    },
  },
  visits: {
    takes: 'psnn',
    example: 'visits(P, X, 0.2, 5)',
    does: it`il passaggio P, dove in più u volte al giorno arriva una scheda scelta a caso in X, in m copie, in media`,
    work([{ passing }, { items, length }, rate, copies], { line }) {
      if (length !== passing.length)
        stop(
          it`Le due popolazioni hanno stringhe di lunghezza diversa: ${passing.length} e ${length} bit.`,
          line,
        );
      if (!items.length) stop(it`L’insieme è vuoto.`, line);
      between(rate, 0, OFTEN, it`Il numero di arrivi al giorno`, line);
      between(copies, 1, COPIES, it`Il numero di copie`, line);
      return new Traffic({ ...passing, visits: [...passing.visits, { cards: items, rate, copies }] });
    },
  },
  serve: {
    takes: 'opn',
    chance: true,
    example: 'serve(U, P, 300)',
    does: it`il servizio dell’ufficio U davanti al passaggio P, per d giorni`,
    work([{ rules }, { passing }, days], { line, random, spend, drawn, item }) {
      whole(days, 2, MOST_DAYS, it`Il numero di giorni`, line);
      whole(rules.r, 1, passing.length, it`La soglia`, line);
      spend(work(rules, passing, days), line);
      const value = service(rules, passing, days, random);
      drawn.push({ value, item });
      return value;
    },
  },
  trial: {
    takes: 'w',
    share: true,
    example: 'trial(W)',
    does: it`quota dei rilevatori in prova, nella seconda metà del servizio`,
    work: ([watch]) => share(watch, TRIAL),
  },
  kept: {
    takes: 'w',
    share: true,
    example: 'kept(W)',
    does: it`quota dei rilevatori conservati come memoria, nella seconda metà del servizio`,
    work: ([watch]) => share(watch, MEMORY),
  },
  mistakes: {
    takes: 'w',
    example: 'mistakes(W)',
    does: it`falsi allarmi al giorno, nella seconda metà del servizio`,
    work: ([watch]) =>
      watch.alarms.filter(({ day, own }) => own && day >= late(watch)).length / (watch.days - late(watch)),
  },
  found: {
    takes: 'ws',
    share: true,
    example: 'found(W, X)',
    does: it`quota degli arrivi di schede di X che sono stati scoperti, nella seconda metà del servizio`,
    work: ([watch, strangers]) =>
      mean(
        visitsOf(watch, strangers)
          .filter(({ day }) => day >= late(watch))
          .map(visit => Number(visit.found)),
      ),
  },
  ever: {
    takes: 'ws',
    share: true,
    example: 'ever(W, X)',
    does: it`quota delle schede di X arrivate che sono state scoperte almeno una volta, in tutto il servizio`,
    work([watch, strangers]) {
      const list = visitsOf(watch, strangers);
      const known = new Set(list.filter(visit => visit.found).map(({ card }) => card));
      return known.size / (new Set(list.map(({ card }) => card)).size || 1);
    },
  },
};
