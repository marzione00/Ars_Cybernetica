// The functions of the language. Each one says what it does, for the guide, and works on what it receives.
//   takes   what it receives, one letter for each argument: n a number, s a set of strings, g a network, e an outbreak,
//           o an office, p what passes in front of it, w the course of its service, l some species, r their race,
//           h the search of an apparatus for its stability, v some lamps that watch one another,
//           m some planets with random feedbacks, y a board of the game of life, f some flocks, i an archipelago,
//           c prey and predators that pursue one another, k communities of species joined at random,
//           a an island that is peopled, b equal islands that receive the same species in different orders,
//           x the name of a state, which expressions.mjs reads by itself
//   share   true when it gives a part of a whole, between 0 and 1, which is also drawn as a bar
//   chance  true when it draws random numbers: it cannot depend on time
import { it } from '../common/i18n.mjs';
import { ON_ASSEMBLY } from './assembly-functions.mjs';
import { ON_COMMUNITIES } from './community-functions.mjs';
import { ON_LAMPS } from './lamp-functions.mjs';
import { ON_LIFE } from './life-functions.mjs';
import { ON_NETWORKS } from './network-functions.mjs';
import { ON_OFFICES } from './office-functions.mjs';
import { ON_POPULATIONS } from './population-functions.mjs';
import { ON_RACES } from './race-functions.mjs';
import { ON_SEARCHES } from './search-functions.mjs';
import { ON_STRINGS } from './string-functions.mjs';
import { ON_WORLDS } from './world-functions.mjs';

export const FUNCTIONS = {
  ...ON_STRINGS,
  ...ON_NETWORKS,
  ...ON_OFFICES,
  ...ON_RACES,
  ...ON_SEARCHES,
  ...ON_LAMPS,
  ...ON_WORLDS,
  ...ON_LIFE,
  ...ON_POPULATIONS,
  ...ON_COMMUNITIES,
  ...ON_ASSEMBLY,
  past: {
    takes: 'xn',
    example: 'past(x, 5)',
    does: it`il valore che lo stato x aveva d unità di tempo prima; per il tempo che precede l’inizio, quello iniziale`,
  },
  mean: {
    takes: 'xn',
    example: 'mean(x, 30)',
    does: it`la media dello stato x nelle ultime d unità di tempo; si usa soltanto in ${'show'}`,
  },
  exp: { takes: 'n', example: 'exp(x)', does: it`esponenziale`, work: ([x]) => Math.exp(x) },
  log: { takes: 'n', example: 'log(x)', does: it`logaritmo naturale`, work: ([x]) => Math.log(x) },
  sqrt: { takes: 'n', example: 'sqrt(x)', does: it`radice quadrata`, work: ([x]) => Math.sqrt(x) },
  abs: { takes: 'n', example: 'abs(x)', does: it`valore assoluto`, work: ([x]) => Math.abs(x) },
  sin: { takes: 'n', example: 'sin(x)', does: it`seno`, work: ([x]) => Math.sin(x) },
  cos: { takes: 'n', example: 'cos(x)', does: it`coseno`, work: ([x]) => Math.cos(x) },
  min: {
    takes: 'nn',
    example: 'min(x, y)',
    does: it`il minore di due numeri`,
    work: ([a, b]) => Math.min(a, b),
  },
  max: {
    takes: 'nn',
    example: 'max(x, y)',
    does: it`il maggiore di due numeri`,
    work: ([a, b]) => Math.max(a, b),
  },
};
