// The ten scenarios of «Coabitanti»: what each has to say, what its rules add to those of the others, and what is asked
// of its balance.
import test from 'node:test';
import assert from 'node:assert/strict';
import { AGES } from '../../site/assets/game/ages.mjs';
import { breathe, threatened } from '../../site/assets/game/breath.mjs';
import { held } from '../../site/assets/game/goals.mjs';
import { HISTORY } from '../../site/assets/game/history.mjs';
import { LEVELS, SCENARIOS, lawOf } from '../../site/assets/game/laws.mjs';
import { sealed } from '../../site/assets/game/meters.mjs';
import { moodOf } from '../../site/assets/game/mood.mjs';
import { move, targets } from '../../site/assets/game/moves.mjs';
import { MOST, bestOf, record, won } from '../../site/assets/game/record.mjs';
import { choose, proceed } from '../../site/assets/game/rivals.mjs';
import {
  AROUND,
  LANDS,
  MANY,
  NEAR,
  begin,
  colonies,
  homes,
  lives,
  total,
  vigour,
  warmth,
} from '../../site/assets/game/rules.mjs';
import { Session } from '../../site/assets/game/session.mjs';
import { GOAL_WORDS, SIGN_WORDS, epilogue, neighbours, verdict } from '../../site/assets/game/tale.mjs';

const [VIRIDIA, ANHELA, FERMENTA, MESSORIA, TEXTORIA, NUBILIA] = [0, 1, 2, 3, 4, 5];
const start = (scenario, seed) => {
  const law = lawOf(scenario);
  return begin({ seed: seed ?? law.seed, law });
};
const vigourAt = (match, species, place) => vigour(match, species, place, lives(match)[species]);

test('ogni età ha leggi coerenti, tre sigilli diversi e parole per dirli', () => {
  assert.equal(SCENARIOS.length, 10);
  assert.deepEqual(Object.keys(HISTORY), SCENARIOS);
  assert.equal(new Set(SCENARIOS.map(name => HISTORY[name].path)).size, SCENARIOS.length);
  const governed = new Set();
  for (const name of SCENARIOS) {
    const { title, when, story, triumph, won: told, earth } = HISTORY[name];
    assert.ok(
      [title, when, ...story, triumph, told, earth].every(text => text.length > 3),
      name,
    );
    for (const level of LEVELS) {
      const law = lawOf(name, level);
      governed.add(law.person);
      assert.equal(law.signs.length, law.turns, name);
      assert.ok(law.present.includes(law.person));
      assert.equal(law.players[law.person], 'person');
      assert.equal(
        Object.values(law.grounds).reduce((a, b) => a + b),
        LANDS.length,
        name,
      );
      assert.ok(law.mutations.every(turn => turn < law.turns));
      assert.ok(law.signs.every(sign => sign in SIGN_WORDS));
      assert.equal(new Set(law.goals.map(([goal]) => goal)).size, MOST);
      assert.equal(law.goals[0][0], 'alive');
      for (const [goal, ...measures] of law.goals) {
        assert.ok(GOAL_WORDS[goal].about(law, ...measures).length > 5);
        assert.ok(goal === 'alive' || GOAL_WORDS[goal].missed(law, ...measures).length > 5);
      }
      assert.ok(neighbours(law).endsWith('.'));
      assert.ok(Object.values(moodOf(begin({ seed: 1, law }))).every(v => v >= 0 && v <= 1));
    }
  }
  assert.equal(governed.size, MANY, 'ogni specie è governata almeno una volta');
  assert.equal(typeof sealed, 'function');
});
test('la fine dice quale sigillo manca, oppure che ci sono tutti', () => {
  for (const name of SCENARIOS) {
    const law = lawOf(name);
    const goals = law.goals.map(([goal]) => goal);
    const said = [goals, goals.slice(0, 2), goals.slice(0, 1)].map(list =>
      epilogue({ over: 'lasted', law }, list),
    );
    assert.equal(said[0], HISTORY[name].won);
    assert.equal(new Set(said).size, 3, name);
    assert.equal(verdict({ law }, goals), HISTORY[name].triumph);
    for (const over of ['lost', 'frozen', 'burnt']) assert.ok(epilogue({ over, law }, []).length > 10);
  }
});
test('il ghiaccio comincia sotto una soglia e finisce sopra un’altra', () => {
  const match = start('snowball');
  const { below, thaw, chill } = match.law.ice;
  assert.ok(below < thaw);
  /** The same match in an air that would have so many degrees without the ice. */
  const at = (degrees, iced) => {
    const bare = { ...match, living: new Uint8Array(match.living.length).fill(0), iced: false };
    bare.living[homes(match, MESSORIA)[0] * MANY + MESSORIA] = 1;
    const air = { ...match.air, carbon: match.air.carbon + degrees - warmth(bare) };
    return { ...bare, air, iced };
  };
  const between = (below + thaw) / 2 - match.law.leak - match.law.star;
  assert.equal(breathe(at(between, false), 'quiet').iced, false);
  assert.equal(breathe(at(between, true), 'quiet').iced, true);
  assert.equal(breathe(at(below - 6, false), 'quiet').iced, true);
  assert.equal(breathe(at(thaw + 3, true), 'quiet').iced, false);
  assert.ok(Math.abs(warmth(at(12, false)) - warmth(at(12, true)) - chill) < 1e-9);
});
test('la lava copre un lato del Tifone, l’asteroide un territorio e i suoi vicini, e lo si sa prima', () => {
  const match = start('traps');
  const lava = { ...match, turn: match.law.signs.indexOf('lava') };
  const place = threatened(lava);
  assert.ok(AROUND.includes(place) && lava.grounds[place] !== 'stone');
  const flowed = breathe(lava);
  assert.deepEqual([flowed.struck, flowed.grounds[place]], [place, 'stone']);
  assert.ok(flowed.air.oxygen < breathe(lava, 'quiet').air.oxygen);
  assert.ok(flowed.air.carbon > breathe(lava, 'quiet').air.carbon);
  const sky = start('impact');
  const falling = { ...sky, turn: sky.law.signs.indexOf('impact') };
  const target = threatened(falling);
  assert.equal(NEAR[target].length, 6);
  const living = sky.living.slice();
  for (const one of [target, ...NEAR[target]])
    living.fill(0, one * MANY, (one + 1) * MANY).set([4], one * MANY);
  const hit = breathe({ ...falling, living, resting: falling.resting.map(() => true) });
  assert.equal(colonies(hit, target, VIRIDIA), 0);
  assert.ok(NEAR[target].every(one => colonies(hit, one, VIRIDIA) <= 2));
  assert.ok(hit.ash && hit.grounds[target] === 'water');
  assert.equal(threatened({ ...sky, turn: 0 }), null);
  assert.equal(threatened(begin()), null, 'in una partita libera nessuno lo sa');
});
test('sotto la polvere chi vive di luce ha poco cibo, e gli altri no', () => {
  const match = start('impact');
  const dusty = { ...match, ash: true, best: match.best.map(best => best - 5) };
  const [clear, dark] = [match, dusty].map(lives);
  assert.ok(Math.abs(dark[VIRIDIA] / clear[VIRIDIA] - match.law.dark) < 1e-9);
  assert.ok(Math.abs(dark[ANHELA] - clear[ANHELA]) < 1e-9);
});
test('chi si fonde con chi respira non teme più l’ossigeno', () => {
  const match = start('union');
  const place = homes(match, FERMENTA)[0];
  const foul = {
    ...match,
    grounds: match.grounds.with(place, 'stone'),
    air: { ...match.air, oxygen: match.law.poison.to },
  };
  assert.equal(vigourAt(foul, FERMENTA, place), 0);
  const merged = move(foul, ANHELA, 'join', FERMENTA);
  assert.ok(vigourAt(merged, FERMENTA, place) > 0);
  assert.ok(held({ ...merged, over: 'lasted' }).includes('merged'));
  assert.ok(!held({ ...foul, over: 'lasted' }).includes('merged'));
});
test('la Regina Rossa cerca la specie più diffusa, e la colpisce anche nei territori vicini', () => {
  const match = start('queen');
  const living = new Uint8Array(match.living.length);
  const place = LANDS.find(one => NEAR[one].length === 6);
  living[place * MANY + FERMENTA] = 3;
  for (const next of NEAR[place]) living[next * MANY + FERMENTA] = 1;
  const far = LANDS.find(one => one !== place && !NEAR[place].includes(one));
  living[far * MANY + VIRIDIA] = 4; // denser, and less widespread
  const next = breathe({ ...match, living, resting: match.resting.map(() => true) }, 'quiet');
  assert.deepEqual(next.sick, { place, species: FERMENTA });
  assert.equal(total(next, FERMENTA), 0);
  assert.equal(colonies(next, far, VIRIDIA), 4);
});
test('i fuochi crescono a ogni turno, le radici e la deriva fanno ciò che promettono', () => {
  const fire = start('fire');
  const empty = { ...fire, living: new Uint8Array(fire.living.length) };
  const given = turn => breathe({ ...empty, turn }, 'quiet').air.carbon;
  assert.ok(Math.abs(given(5) - given(0) - 5 * fire.law.rising) < 1e-9);
  const mine = homes(fire, TEXTORIA);
  const place = mine[0];
  const strange = { ...fire, grounds: fire.grounds.with(place, 'mud') };
  assert.equal(
    colonies(move(strange, TEXTORIA, 'till', place), place, TEXTORIA),
    colonies(fire, place, TEXTORIA) + 1,
  );
  assert.equal(targets(fire, NUBILIA, 'spread').length, LANDS.length);
});
test('i sigilli conservati sono i migliori, e una memoria guasta vale come vuota', () => {
  const kept = new Map();
  globalThis.localStorage = {
    getItem: name => kept.get(name) ?? null,
    setItem: (name, value) => kept.set(name, value),
  };
  try {
    assert.deepEqual(bestOf(record().faint), { seals: 0, level: null });
    won('faint', 'clement', 2);
    won('faint', 'clement', 1);
    won('faint', 'harsh', 2);
    won('oxidation', 'uncertain', 0);
    assert.deepEqual(record().faint, { clement: 2, harsh: 2 });
    assert.deepEqual(bestOf(record().faint), { seals: 2, level: 'harsh' });
    assert.deepEqual(record().oxidation, {});
    const [name] = kept.keys();
    for (const bad of [
      '{',
      'null',
      '[]',
      '{"faint":{"clement":99,"x":3}}',
      '{"faint":7}',
      '{"__proto__":{"a":1}}',
    ]) {
      kept.set(name, bad);
      assert.deepEqual(record().faint, {}, bad);
    }
  } finally {
    delete globalThis.localStorage;
  }
});

/** The seals of a whole match in which the reader decides with a policy. */
function sealsOf(scenario, level, seed, policy) {
  const session = new Session({ scenario, level, seed });
  const { person } = session.match.law;
  while (session.now)
    if (session.now.kind !== 'breath' && session.now.species === person) session.decide(policy(session));
    else proceed(session);
  return held(session.match).length;
}
const rests = session =>
  session.now.kind === 'book' && session.bookable.includes('rest')
    ? 'rest'
    : session.now.action === 'rest' || choose(session);
test('in ogni età chi riposa sempre non ottiene i tre sigilli, e chi bada al turno non li ottiene ogni volta', () => {
  const seeds = [101, 102, 103, 104, 105, 106, 107, 108];
  for (const name of Object.keys(AGES)) {
    assert.ok(
      seeds.slice(0, 4).every(seed => sealsOf(name, 'uncertain', seed, rests) < MOST),
      name,
    );
    const greedy = seeds.map(seed => sealsOf(name, 'uncertain', seed, choose));
    assert.ok(
      greedy.some(seals => seals < MOST),
      name,
    );
    assert.ok(
      greedy.some(seals => seals > 0),
      name,
    );
  }
});
