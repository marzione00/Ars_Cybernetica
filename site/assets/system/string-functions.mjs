// The functions of the language that work on sets of strings. The fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST, WORK } from './budget.mjs';
import { stop, whole } from './demands.mjs';
import { changed, contiguous, equal, full, holes, mature, randomStrings } from './strings.mjs';
import { Strings } from './values.mjs';
import { mostVersions, versions } from './versions.mjs';

const MOST = 10000; // strings in a set
const MOST_TRIES = 400000; // candidates of a selection
const MOST_FREE = 16; // positions of a card that may change

function sameLength(a, b, line) {
  if (a.length !== b.length)
    stop(it`Le due popolazioni hanno stringhe di lunghezza diversa: ${a.length} e ${b.length} bit.`, line);
}
/** For each string of the second set, how many detectors recognise it and the place of the first in the first set. */
function test(detectors, strings, rule, threshold, { line, tests, item, spend }) {
  sameLength(detectors, strings, line);
  whole(threshold, 1, strings.length, it`La soglia`, line);
  spend((detectors.items.length + COST.record) * strings.items.length, line);
  const { length } = strings;
  const meets =
    rule === 'contiguous'
      ? (d, x) => contiguous(d, x, length, threshold)
      : (d, x) => equal(d, x, length) >= threshold;
  const found = strings.items.map(x => {
    let [hits, first] = [0, -1];
    detectors.items.forEach((d, i) => {
      if (!meets(d, x)) return;
      hits++;
      if (first < 0) first = i;
    });
    return { hits, first };
  });
  tests.push({ detectors, strings, rule, threshold, found, item });
  return found;
}
const mean = list => (list.length ? list.reduce((sum, value) => sum + value, 0) / list.length : 0);
const share = found => mean(found.map(({ hits }) => (hits ? 1 : 0)));

export const ON_STRINGS = {
  strings: {
    takes: 'nn',
    chance: true,
    example: 'strings(60, 16)',
    does: it`n stringhe casuali diverse, di L bit ciascuna`,
    work([n, length], { line, random, spend }) {
      whole(length, 2, 32, it`La lunghezza`, line);
      whole(n, 1, Math.min(MOST, 2 ** length / 2), it`Il numero di stringhe`, line);
      spend(n * COST.string, line);
      return new Strings(randomStrings(n, length, random), length);
    },
  },
  mature: {
    takes: 'nsn',
    chance: true,
    example: 'mature(400, S, 8)',
    does: it`n rilevatori casuali che non riconoscono alcuna stringa di S con r bit contigui`,
    work([n, self, r], { line, random, spend }) {
      whole(n, 1, MOST, it`Il numero di rilevatori`, line);
      whole(r, 1, self.length, it`La soglia`, line);
      const most = Math.min(MOST_TRIES, Math.floor(WORK / 2 / self.items.length));
      const { detectors, tries } = mature(n, self.items, self.length, r, random, most);
      spend(tries * self.items.length, line);
      if (!detectors.length)
        stop(
          it`In ${tries} tentativi nessun candidato è sopravvissuto alla selezione.`,
          line,
          it`Conviene aumentare la soglia r oppure ridurre il proprio.`,
        );
      return new Strings(detectors, self.length, { tries, asked: n });
    },
  },
  seen: {
    takes: 'ssn',
    share: true,
    example: 'seen(D, X, 8)',
    does: it`quota delle stringhe di X riconosciute da almeno un rilevatore di D, con r bit contigui`,
    work: ([detectors, strings, r], place) => share(test(detectors, strings, 'contiguous', r, place)),
  },
  alike: {
    takes: 'ssn',
    share: true,
    example: 'alike(D, X, 27)',
    does: it`quota delle stringhe di X con almeno m bit uguali, in qualunque posizione, a un elemento di D`,
    work: ([detectors, strings, m], place) => share(test(detectors, strings, 'alike', m, place)),
  },
  hits: {
    takes: 'ssn',
    example: 'hits(D, X, 27)',
    does: it`numero medio di elementi di D che hanno almeno m bit uguali a una stringa di X`,
    work: ([detectors, strings, m], place) =>
      mean(test(detectors, strings, 'alike', m, place).map(({ hits }) => hits)),
  },
  flip: {
    takes: 'sn',
    chance: true,
    example: 'flip(S, 1)',
    does: it`le stringhe di S, ciascuna con k bit cambiati a caso`,
    work([strings, k], { line, random, spend }) {
      whole(k, 0, strings.length, it`Il numero di bit`, line);
      spend(strings.items.length * (COST.string + k * COST.change), line);
      return new Strings(changed(strings.items, strings.length, k, random), strings.length);
    },
  },
  join: {
    takes: 'ss',
    example: 'join(S, T)',
    does: it`le stringhe che appartengono a S oppure a T`,
    work([a, b], { line, spend }) {
      sameLength(a, b, line);
      spend((a.items.length + b.items.length) * COST.string, line);
      const items = [...new Set([...a.items, ...b.items])];
      if (items.length > MOST) stop(it`Un insieme contiene al massimo ${MOST} stringhe.`, line);
      return new Strings(items, a.length);
    },
  },
  without: {
    takes: 'ss',
    example: 'without(X, S)',
    does: it`le stringhe di X che non appartengono a S`,
    work([a, b], { line, spend }) {
      sameLength(a, b, line);
      spend((a.items.length + b.items.length) * COST.string, line);
      const other = new Set(b.items);
      return new Strings(
        a.items.filter(item => !other.has(item)),
        a.length,
      );
    },
  },
  holes: {
    takes: 'sn',
    example: 'holes(S, 8)',
    does: it`le stringhe estranee a S che nessun rilevatore ammesso può riconoscere con r bit contigui, fino a 16 bit`,
    work([self, r], { line, spend }) {
      if (self.length > 16) stop(it`La ricerca delle lacune richiede stringhe di 16 bit al massimo.`, line);
      whole(r, 1, self.length, it`La soglia`, line);
      spend(COST.search, line);
      return new Strings(holes(self.items, self.length, r), self.length);
    },
  },
  versions: {
    takes: 'sn',
    chance: true,
    example: 'versions(M, 8)',
    does: it`le versioni successive di una scheda, scritte finché ogni altra verrebbe riconosciuta con r bit contigui da una delle precedenti; M segna con 1 le posizioni che possono cambiare`,
    work([marks, r], { line, random, spend }) {
      if (marks.items.length !== 1)
        stop(it`Le posizioni che possono cambiare si indicano con una sola stringa.`, line);
      whole(r, 1, marks.length, it`La soglia`, line);
      const [free] = marks.items;
      const count = [...free.toString(2)].filter(bit => bit === '1').length;
      whole(count, 0, MOST_FREE, it`Il numero di posizioni che possono cambiare`, line);
      const most = mostVersions(free, marks.length, r);
      if (most > MOST_FREE ** 2) stop(it`Con questa soglia le versioni sarebbero troppe.`, line);
      spend(2 ** count * most + most * COST.string, line);
      return new Strings(versions(free, marks.length, r, random), marks.length);
    },
  },
  size: {
    takes: 's',
    example: 'size(D)',
    does: it`il numero delle stringhe di un insieme`,
    work: ([strings]) => strings.amount,
  },
  tries: {
    takes: 's',
    example: 'tries(D)',
    does: it`quanti candidati sono stati generati per ottenere i rilevatori D`,
    work: ([strings], { line }) =>
      strings.tries ?? stop(it`L’insieme non è stato prodotto da mature().`, line),
  },
  set: {
    takes: 't+',
    example: 'set("0110", "1011")',
    does: it`un insieme di stringhe scritte per esteso`,
    work(texts, { line }) {
      const items = texts.map(text => text.replaceAll(' ', ''));
      const [{ length }] = items;
      if (items.some(item => !/^[01]{2,32}$/.test(item) || item.length !== length))
        stop(it`Le stringhe devono avere la stessa lunghezza, da 2 a 32 cifre 0 o 1.`, line);
      return new Strings([...new Set(items.map(item => (parseInt(item, 2) & full(length)) >>> 0))], length);
    },
  },
};
