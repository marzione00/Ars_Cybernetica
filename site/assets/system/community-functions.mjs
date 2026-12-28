// The functions of the language on species that live on one another. The fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { DRAWN, STEPS, inhabited, lasting, pursuit, steady, webs } from './communities.mjs';
import { between, whole } from './demands.mjs';

const MOST = 300; // places of a pursuit
const LARGEST = 60; // species of a community
const SETTLED = 100; // the last weeks, over which the share of the places is averaged

const keep = (value, { drawn, item }) => {
  drawn.push({ value, item });
  return value;
};

export const ON_COMMUNITIES = {
  pursuit: {
    takes: 'nnnn',
    chance: true,
    example: 'pursuit(120, 2, 3, 0.7)',
    does: it`duecento settimane di prede e predatori su n posti: le prede raggiungono i posti vuoti al ritmo c e i predatori i posti con le prede al ritmo h, moltiplicati per la quota dei posti da cui possono arrivare; dove sono insieme le prede si esauriscono al ritmo e`,
    work([n, reach, chase, spent], place) {
      const { line, random, spend } = place;
      whole(n, 2, MOST, it`Il numero di posti`, line);
      between(reach, 0, 20, it`Il ritmo degli arrivi`, line);
      between(chase, 0, 20, it`Il ritmo della caccia`, line);
      between(spent, 0, 20, it`Il ritmo dell’esaurimento`, line);
      spend(n * STEPS * COST.change, line);
      return keep(pursuit({ n, reach, chase, spent }, random), place);
    },
  },
  lasting: {
    takes: 'c',
    example: 'lasting(Q)',
    does: it`le settimane trascorse prima che i predatori scompaiano da tutti i posti, al massimo duecento`,
    work: ([value]) => lasting(value),
  },
  grazed: {
    takes: 'c',
    share: true,
    example: 'grazed(Q)',
    does: it`quota dei posti con le prede, in media nelle ultime cento settimane`,
    work: ([{ weeks }]) => inhabited(weeks.slice(-SETTLED)).reduce((sum, share) => sum + share, 0) / SETTLED,
  },
  webs: {
    takes: 'nnnn',
    chance: true,
    example: 'webs(20, 0.3, 0.3, 0)',
    does: it`quaranta comunità di n specie: due specie sono legate con probabilità c, con effetti estratti da una distribuzione normale di deviazione s; in una quota q delle coppie una specie si nutre dell’altra`,
    work([size, joined, strength, hunts], place) {
      const { line, random, spend } = place;
      whole(size, 2, LARGEST, it`Il numero di specie`, line);
      between(joined, 0, 1, it`La probabilità di un legame`, line);
      between(strength, 0, 10, it`La forza dei legami`, line);
      between(hunts, 0, 1, it`La quota di coppie fra preda e predatore`, line);
      spend(DRAWN * size ** 3 * COST.turn, line);
      return keep(webs({ size, joined, strength, hunts }, random), place);
    },
  },
  steady: {
    takes: 'k',
    share: true,
    example: 'steady(K)',
    does: it`quota delle comunità stabili, nelle quali ogni piccolo scostamento si estingue`,
    work: ([value]) => steady(value),
  },
};
