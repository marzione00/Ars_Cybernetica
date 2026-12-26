// The functions of the language that describe planets with random feedbacks. The fields of each one are described in
// functions.mjs.
import { it } from '../common/i18n.mjs';
import { COST } from './budget.mjs';
import { between, whole } from './demands.mjs';
import { STEPS_EACH, worlds } from './worlds.mjs';

const MOST = 300; // planets
const STRONGEST = 40; // degrees for each era: a stronger feedback would need shorter steps
const LARGEST = 60;
const TIGHTEST = 5;

export const ON_WORLDS = {
  worlds: {
    takes: 'nnnn',
    chance: true,
    example: 'worlds(100, 20, 15, 0)',
    does: it`la storia di n pianeti per tre miliardi di anni: ciascuno ha retroazioni casuali di forza q e riceve accidenti di grandezza d, mentre r è una regolazione comune a tutti; chi esce dall’intervallo fra −10 e 60 gradi è perduto`,
    work([n, strength, accidents, pull], { line, random, spend, drawn, item }) {
      whole(n, 2, MOST, it`Il numero di pianeti`, line);
      between(strength, 0, STRONGEST, it`La forza delle retroazioni`, line);
      between(accidents, 0, LARGEST, it`La grandezza degli accidenti`, line);
      between(pull, 0, TIGHTEST, it`La regolazione`, line);
      spend(n * STEPS_EACH * COST.change, line);
      const value = worlds({ n, strength, accidents, pull }, random);
      drawn.push({ value, item });
      return value;
    },
  },
  lived: {
    takes: 'm',
    share: true,
    example: 'lived(Z)',
    does: it`quota dei pianeti che sono rimasti abitabili fino alla fine`,
    work: ([{ lived }]) => lived.filter(Boolean).length / lived.length,
  },
  again: {
    takes: 'm',
    share: true,
    example: 'again(Z)',
    does: it`fra i pianeti rimasti abitabili, quota di quelli che lo rimangono ripetendo la storia con le stesse retroazioni e altri accidenti; 0 se nessuno è rimasto`,
    work: ([{ lived, again }]) => {
      const left = again.filter((_, i) => lived[i]);
      return left.length ? left.filter(Boolean).length / left.length : 0;
    },
  },
};
