// The functions of the language that describe some species and the race between them. The fields of each one are
// described in functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { stop, whole } from './demands.mjs';
import { race } from './race.mjs';
import { Species } from './values.mjs';

const MOST = 16; // species in a race
const MOST_TRAITS = 24;
const LONGEST = 5000; // generations

/** The work of a race: a trial, and the fitness of all the species again when it succeeds. */
const work = ({ N, links, C }, generations) =>
  (links.length + 2) * N * (links.length + 2 + (C ? 1 : 0)) * generations * COST.trait;
/** The mean fitness of some species in the last third of a race. */
function late({ fitness, generations }, group) {
  const list = fitness.slice(-Math.max(1, Math.floor(generations / 3)));
  const sum = list.reduce((all, now) => all + group.reduce((part, a) => part + now[a], 0), 0);
  return sum / (list.length * group.length);
}

export const ON_RACES = {
  species: {
    takes: 'nnn',
    example: 'species(1, 24, 8)',
    does: it`s specie con N caratteri ciascuna, dove l’effetto di un carattere dipende da altri K della stessa specie`,
    work([count, traits, links], { line }) {
      whole(count, 1, MOST - 1, it`Il numero di specie`, line);
      whole(traits, 2, MOST_TRAITS, it`Il numero di caratteri`, line);
      whole(links, 0, traits - 1, it`Il numero di legami`, line);
      return new Species(count, traits, links);
    },
  },
  race: {
    takes: 'llnn',
    chance: true,
    example: 'race(A, B, 8, 250)',
    does: it`il corso di due gruppi di specie per d generazioni, dove ogni carattere risente di C caratteri di ciascuna delle altre specie`,
    work([a, b, C, generations], place) {
      const { line, random, spend, drawn, item } = place;
      const count = a.count + b.count;
      if (count > MOST) stop(it`Una corsa contiene al massimo ${MOST} specie.`, line);
      if (a.traits !== b.traits) stop(it`Le specie di una corsa hanno lo stesso numero di caratteri.`, line);
      whole(C, 0, a.traits, it`Il numero di caratteri altrui`, line);
      whole(generations, 3, LONGEST, it`Il numero di generazioni`, line);
      const links = [a, b].flatMap(group => new Array(group.count).fill(group.links));
      const shape = { N: a.traits, links, C };
      spend(work(shape, generations), line);
      const value = race(shape, generations, random, a.count);
      drawn.push({ value, item });
      return value;
    },
  },
  fitness: {
    takes: 'rn',
    example: 'fitness(R, 1)',
    does: it`l’adattamento medio del primo o del secondo gruppo di specie, nell’ultimo terzo della corsa`,
    work([course, which], { line }) {
      whole(which, 1, 2, it`Il gruppo`, line);
      const group = course.fitness[0].map((_, a) => a).filter(a => a < course.first === (which === 1));
      return late(course, group);
    },
  },
  settled: {
    takes: 'r',
    share: true,
    example: 'settled(R)',
    does: it`1 se la corsa si è fermata perché nessuna specie può più migliorare cambiando un carattere, 0 altrimenti`,
    work: ([course]) => (course.stopped === null ? 0 : 1),
  },
};
