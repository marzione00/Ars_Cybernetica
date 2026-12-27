// The guided match of «Coabitanti»: every step is allowed, and what its words announce happens.
import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE, SEED } from '../../site/assets/game/guide.mjs';
import { choose } from '../../site/assets/game/rivals.mjs';
import { SPECIES, colonies, homes, total, warmth } from '../../site/assets/game/rules.mjs';
import { Session } from '../../site/assets/game/session.mjs';

test('la partita guidata si gioca come è scritta', () => {
  const session = new Session({ seed: SEED, players: ['person', ...SPECIES.slice(1).map(() => 'selfish')] });
  const seen = [];
  const steps = GUIDE.filter(({ choice }) => choice !== undefined);
  while (seen.length < steps.length || session.now.species !== 0) {
    const { kind, species, action } = session.now;
    if (kind === 'breath') session.breathe();
    else if (species) session.decide(choose(session));
    else if (action === 'rest') {
      assert.equal(choose(session), true, 'chi si modera non deve scegliere altro');
      session.decide(true);
    } else {
      const { choice } = steps[seen.length];
      assert.ok(session.accepts(choice), `passo ${seen.length + 1}`);
      seen.push(session.match);
      session.decide(choice);
    }
  }
  const [first, , adapting, spreading, second, , tilling, contending, third, , joining] = seen;
  assert.equal(total(first, 0), 4);
  assert.equal(homes(first, 0).length, 2);
  assert.deepEqual([first.best[0], Math.round(warmth(first))], [14, 18]);
  assert.equal(adapting.turn, 0);
  assert.ok([27, 26].filter(place => colonies(spreading, place, 1)).length === 1);
  assert.ok(second.ash && warmth(second) < warmth(first));
  assert.ok(total(second, 0) > 6);
  assert.equal(tilling.grounds[27], 'meadow');
  assert.ok(colonies(tilling, 27, 0) && colonies(tilling, 27, 1));
  assert.equal(contending.grounds[27], 'water');
  assert.ok(homes(third, 0).filter(place => colonies(third, place, 1)).length > 1);
  assert.equal(homes(third, 0).filter(place => colonies(third, place, 0) === 4).length, 2);
  assert.equal(third.sick, null);
  assert.deepEqual(joining.unions[0], null);
  assert.equal(session.match.unions[0], 1);
  assert.equal(SPECIES[session.match.sick.species].name, 'textoria');
});
