// The functions of the language that follow animals one at a time. The fields of each one are described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, whole } from './demands.mjs';
import { CENTURY, STEPS, archipelago, flocks, inhabited } from './populations.mjs';

const MOST = 300; // flocks, or islets
const LARGEST = 1e4; // animals at the beginning, and those for which there is room
const YEARLY = 20; // drawings of a number in a year of a flock, on average

const keep = (value, { drawn, item }) => {
  drawn.push({ value, item });
  return value;
};

export const ON_POPULATIONS = {
  flocks: {
    takes: 'nnnnn',
    chance: true,
    example: 'flocks(50, 10, 0.3, 40, 0.4)',
    does: it`la storia di n branchi separati per cento anni: ciascuno comincia con a animali, cresce al ritmo r finché c’è posto per K, e riceve annate buone e cattive di grandezza s; i nati si contano uno per uno`,
    work([n, first, growth, room, accidents], place) {
      const { line, random, spend } = place;
      whole(n, 1, MOST, it`Il numero di branchi`, line);
      whole(first, 1, LARGEST, it`Il numero di animali all’inizio`, line);
      between(growth, -2, 2, it`Il ritmo della crescita`, line);
      between(room, 1, LARGEST, it`Il posto per gli animali`, line);
      between(accidents, 0, 2, it`La grandezza delle annate`, line);
      spend(n * CENTURY * YEARLY * COST.change, line);
      return keep(flocks({ n, first, growth, room, accidents }, random), place);
    },
  },
  vanished: {
    takes: 'f',
    share: true,
    example: 'vanished(F)',
    does: it`quota dei branchi scomparsi entro cento anni`,
    work: ([{ courses }]) => courses.filter(course => !course.at(-1)).length / courses.length,
  },
  heads: {
    takes: 'f',
    example: 'heads(F)',
    does: it`numero medio di animali nei branchi rimasti dopo cento anni; 0 se non ne è rimasto nessuno`,
    work: ([{ courses }]) => {
      const left = courses.map(course => course.at(-1)).filter(Boolean);
      return left.length ? left.reduce((sum, animals) => sum + animals, 0) / left.length : 0;
    },
  },
  islets: {
    takes: 'nnnn',
    chance: true,
    example: 'islets(100, 0.3, 0.1, 0)',
    does: it`duecento anni di un arcipelago di n isolotti: quelli vuoti vengono raggiunti al ritmo c, moltiplicato per la quota di isolotti abitati, e quelli abitati si svuotano al ritmo e; una quota w non può essere abitata`,
    work([n, reach, empties, lost], place) {
      const { line, random, spend } = place;
      whole(n, 2, MOST, it`Il numero di isolotti`, line);
      between(reach, 0, 5, it`Il ritmo degli arrivi`, line);
      between(empties, 0, 5, it`Il ritmo delle scomparse`, line);
      between(lost, 0, 1, it`La quota di isolotti perduti`, line);
      spend(n * STEPS * COST.change, line);
      return keep(archipelago({ n, reach, empties, lost }, random), place);
    },
  },
  peopled: {
    takes: 'i',
    share: true,
    example: 'peopled(I)',
    does: it`quota degli isolotti abitati, in media negli ultimi cinquant’anni`,
    work: ([course]) => inhabited(course),
  },
};
