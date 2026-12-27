// The game «Coabitanti»: its rules, the players without a reader, and the results that chapter 15 quotes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LASTED } from '../../site/assets/figures/comparison/matches.mjs';
import { choose, match } from '../../site/assets/game/rivals.mjs';
import {
  GASES,
  NEAR,
  PLACES,
  SPECIES,
  TURNS,
  VOLCANO,
  begin,
  close,
  linked,
  move,
  owned,
  targets,
  warmth,
} from '../../site/assets/game/rules.mjs';
import { KINDS, TASTES, trials } from '../../site/assets/game/trials.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { quoted } from '../support/quoted.mjs';

const { says } = quoted('15-regolatori.md');
const sum = list => list.reduce((a, b) => a + b, 0);
const last = list => [...list].at(-1);

test('l’isola ha trentasette esagoni e un vulcano che nessuno occupa', () => {
  assert.equal(PLACES.length, 37);
  assert.deepEqual(PLACES[VOLCANO], [0, 0]);
  NEAR.forEach((list, place) => {
    assert.ok(!list.includes(VOLCANO) && !list.includes(place));
    for (const other of list) assert.ok(NEAR[other].includes(place));
  });
  for (let seed = 1; seed < 30; seed++) {
    const start = begin({ seed });
    SPECIES.forEach((_, species) => assert.equal(owned(start, species).length, 3));
    assert.equal(sum(start.homes.map(one => one.length)), 12, 'nessun posto conteso all’inizio');
  }
});
test('i gas si conservano, tranne quelli del vulcano', () => {
  const start = begin({ seed: 4 });
  const total = one => sum(GASES.map(gas => one.gases[gas]));
  assert.ok(Math.abs(total(close(start, null)) - total(start)) < 1e-9);
  assert.ok(Math.abs(total(close(start, 'gas')) - total(start) - 4) < 1e-9);
  assert.ok(warmth(close(start, 'ash')) < warmth(close(start, null)) - 5);
});
test('ogni mossa rispetta le regole, anche la più insensata', () => {
  const random = generator(9);
  for (let seed = 1; seed <= 40; seed++) {
    let now = begin({ seed });
    while (!now.over) {
      for (let species = 0; species < SPECIES.length; species++) {
        const action = ['spread', 'contend', 'join', 'adapt', 'rest'][random.below(5)];
        const allowed = targets(now, species, action);
        const places = Array.from({ length: 4 }, () => random.below(PLACES.length));
        const after = move(now, species, { action, places, toward: 40 * random.share() - 20 });
        after.homes.forEach((homes, place) => {
          assert.ok(homes.length <= 2 && new Set(homes).size === homes.length);
          if (homes.length === 2) assert.ok(linked(...homes));
          if (homes.includes(species) && !now.homes[place].includes(species))
            assert.ok(allowed.includes(place));
        });
        assert.equal(after.homes[VOLCANO].length, 0);
        assert.ok(Math.abs(after.best[species] - now.best[species]) <= 4);
        now = after;
      }
      now = close(now);
      for (const gas of GASES) assert.ok(now.gases[gas] >= 0);
      SPECIES.forEach((_, species) => assert.ok(owned(now, species).length >= 0));
    }
    assert.ok(now.turn <= TURNS);
  }
});
test('chi gioca da solo sceglie sempre una mossa, e la partita si può ripetere', () => {
  const start = begin({ seed: 12 });
  SPECIES.forEach((_, species) => assert.ok(choose(start, species)));
  assert.deepEqual(match(start), match(begin({ seed: 12 })));
});
test('duecento partite per ogni caso', () => {
  const results = {
    selfish: last(trials(KINDS.selfish, 200)),
    helpful: last(trials(KINDS.selfish, 200, TASTES.helpful)),
    harmful: last(trials(KINDS.selfish, 200, TASTES.harmful)),
    algae: last(trials(KINDS.algae, 200)),
    breathers: last(trials(KINDS.breathers, 200)),
    prudent: last(trials(KINDS.prudent, 200)),
  };
  assert.deepEqual(
    Object.fromEntries(Object.entries(results).map(([name, { lasted }]) => [name, lasted])),
    LASTED,
  );
  const [algae, breathers, brewers, gleaners] = results.breathers.scores;
  assert.equal(Math.round(breathers), 78);
  assert.ok(Math.min(algae, brewers, gleaners) > 90);
  says('poco più di quattro casi su dieci', 'novantacinque su cento', 'in media 78 punti');
});
