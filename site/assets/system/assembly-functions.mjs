// The functions of the language on the species that gather on an island. The fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { ISLANDS, YEARS, company, newcomers, orders, richness, settling, stepsFor } from './assembly.mjs';
import { COST } from './budget.mjs';
import { between, whole } from './demands.mjs';

const POOL = 100; // species of a mainland
const LARGEST = 16; // species that compete for the same islands

const keep = (value, { drawn, item }) => {
  drawn.push({ value, item });
  return value;
};

export const ON_ASSEMBLY = {
  settling: {
    takes: 'nnn',
    chance: true,
    example: 'settling(60, 0.03, 0.05)',
    does: it`cento anni di un’isola vuota davanti a una costa con n specie: ogni anno ciascuna specie assente arriva con probabilità i, e ciascuna specie presente scompare con probabilità e`,
    work([pool, reach, loss], place) {
      const { line, random, spend } = place;
      whole(pool, 1, POOL, it`Il numero di specie della costa`, line);
      between(reach, 0, 1, it`La probabilità di un arrivo`, line);
      between(loss, 0, 1, it`La probabilità di una scomparsa`, line);
      spend(pool * YEARS * COST.change, line);
      return keep(settling({ pool, reach, loss }, random), place);
    },
  },
  richness: {
    takes: 'a',
    example: 'richness(N)',
    does: it`numero delle specie dell’isola, in media negli ultimi cinquant’anni`,
    work: ([value]) => richness(value),
  },
  newcomers: {
    takes: 'a',
    share: true,
    example: 'newcomers(N)',
    does: it`quota delle specie presenti alla fine che cinquant’anni prima mancavano`,
    work: ([value]) => newcomers(value),
  },
  orders: {
    takes: 'nn',
    chance: true,
    example: 'orders(8, 0.8)',
    does: it`ventiquattro isole uguali che ricevono le stesse n specie, ciascuna isola in un ordine diverso: due specie si danneggiano a vicenda con una forza compresa fra la metà di c e una volta e mezza c, in rapporto al danno che ciascuna fa a sé stessa`,
    work([size, strength], place) {
      const { line, random, spend } = place;
      whole(size, 2, LARGEST, it`Il numero di specie`, line);
      between(strength, 0, 10, it`La forza della concorrenza`, line);
      spend(ISLANDS * stepsFor(size) * size ** 2 * COST.place, line);
      return keep(orders({ size, strength }, random), place);
    },
  },
  outcomes: {
    takes: 'b',
    example: 'outcomes(O)',
    does: it`numero delle comunità diverse che si trovano sulle isole alla fine degli arrivi`,
    work: ([{ ends }]) => ends.length,
  },
  company: {
    takes: 'b',
    example: 'company(O)',
    does: it`numero medio di specie su un’isola alla fine degli arrivi`,
    work: ([value]) => company(value),
  },
};
