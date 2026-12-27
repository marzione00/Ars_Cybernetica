// The matches of «Coabitanti» without a reader, whose results chapter 15 quotes and its figure draws.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LASTED, MATCHES } from '../../site/assets/figures/comparison/matches.mjs';
import { SPECIES } from '../../site/assets/game/rules.mjs';
import { TASTES, cast, trials } from '../../site/assets/game/trials.mjs';
import { quoted } from '../support/quoted.mjs';

const { says } = quoted('15-regolatori.md');
const last = options => [...trials(MATCHES, options)].at(-1);
const ANHELA = 1;
const mean = list => list.reduce((a, b) => a + b, 0) / list.length;
const others = scores => mean(scores.filter((_, species) => species !== ANHELA));

test('cinquecento partite per ogni caso', () => {
  const results = {
    selfish: last({}),
    helpful: last({ best: TASTES.helpful }),
    harmful: last({ best: TASTES.harmful }),
    viridia: last({ players: cast('viridia') }),
    anhela: last({ players: cast('anhela') }),
    prudent: last({ players: cast(...SPECIES.map(({ name }) => name)) }),
  };
  assert.deepEqual(
    Object.fromEntries(Object.entries(results).map(([name, { lasted }]) => [name, lasted])),
    LASTED,
  );
  says('in poco più di metà dei casi', 'quasi tre su quattro', 'dodici su cento', 'settantadue su cento');
  const { selfish, anhela } = results;
  assert.equal(Math.round(selfish.scores[ANHELA]), 166);
  assert.equal(Math.round(anhela.scores[ANHELA]), 176);
  const [own, given] = [
    anhela.scores[ANHELA] - selfish.scores[ANHELA],
    others(anhela.scores) - others(selfish.scores),
  ];
  assert.ok(given / own > 1.7 && given / own < 2.4, `${own} ${given}`);
  assert.ok(anhela.wins[ANHELA] < selfish.wins[ANHELA]);
  says('da 166 a 176', 'guadagnano però il doppio');
  const cloudless = last({ rules: { clouds: false } });
  assert.ok(Math.abs(cloudless.lasted - selfish.lasted) < 0.02 * MATCHES);
});
test('nessuna specie è condannata dalle regole', () => {
  const { lasted, wins, scores } = last({});
  assert.ok(Math.min(...wins) > 0.08 * lasted, wins.join());
  assert.ok(Math.max(...scores) < 1.1 * Math.min(...scores), scores.join());
});
