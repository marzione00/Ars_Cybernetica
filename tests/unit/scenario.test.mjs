// «La Grande Ossidazione»: the laws of the scenario, the mutations, the goals, what is foreseen and announced, and the
// balance between who only rests, who minds only the turn, and who looks far ahead.
import test from 'node:test';
import assert from 'node:assert/strict';
import { awaited, breathe, fate } from '../../site/assets/game/breath.mjs';
import { forecast, prospect } from '../../site/assets/game/forecast.mjs';
import { SEALS, held } from '../../site/assets/game/goals.mjs';
import { CLASSIC, LEVELS, SCENARIOS, lawOf } from '../../site/assets/game/laws.mjs';
import { moments } from '../../site/assets/game/moments.mjs';
import { between, moodOf, skyWith } from '../../site/assets/game/mood.mjs';
import { allows, move, rival, seedsOf, targets } from '../../site/assets/game/moves.mjs';
import { MUTATIONS, OFFERED, acquired, offers } from '../../site/assets/game/mutations.mjs';
import { choose, proceed } from '../../site/assets/game/rivals.mjs';
import {
  LANDS,
  MANY,
  NEAR,
  SPECIES,
  begin,
  colonies,
  homes,
  lives,
  total,
  vigour,
  warmth,
} from '../../site/assets/game/rules.mjs';
import { Session, replayed } from '../../site/assets/game/session.mjs';
import {
  LEVEL_WORDS,
  MOMENT_WORDS,
  SEAL_WORDS,
  SIGN_WORDS,
  TRAIT_WORDS,
} from '../../site/assets/game/tale.mjs';
import { skyOf } from '../../site/assets/relief/light.mjs';

const [VIRIDIA, ANHELA, FERMENTA, MESSORIA] = [0, 1, 2, 3];
const law = lawOf('oxidation');
const start = (seed = law.seed) => begin({ seed, law });
/** A match with other colonies: [place, species, how many]; the rest of the island is empty. */
function only(match, ...who) {
  const living = new Uint8Array(match.living.length);
  for (const [place, species, many] of who) living[place * MANY + species] = many;
  return { ...match, living };
}
const vigourAt = (match, species, place) => vigour(match, species, place, lives(match)[species]);

test('l’isola del Grande Ossidazione ha quattro specie, i terreni voluti e un livello fra tre', () => {
  assert.equal(lawOf(undefined), CLASSIC);
  assert.deepEqual(Object.keys(SCENARIOS.oxidation.levels), LEVELS);
  assert.deepEqual(Object.keys(LEVEL_WORDS), LEVELS);
  for (const level of LEVELS) {
    const session = new Session({ scenario: 'oxidation', level });
    assert.equal(session.players[VIRIDIA], 'person');
    assert.equal(session.players.length, SPECIES.length);
    assert.equal(session.match.iron, session.match.law.iron);
    assert.equal(session.seed, law.seed);
  }
  for (let seed = 1; seed < 30; seed++) {
    const match = start(seed);
    assert.deepEqual(
      SPECIES.map((_, species) => total(match, species)),
      [4, 4, 4, 4, 0, 0],
    );
    // The corners of the four species take the ground that they need.
    const water = LANDS.filter(place => match.grounds[place] === 'water').length;
    assert.ok(Math.abs(water - law.grounds.water) <= 3, water);
  }
  assert.equal(law.signs.length, law.turns);
});
test('il ferro trattiene l’ossigeno finché ce n’è, poi l’ossigeno brucia il metano', () => {
  const match = start();
  const held = breathe(match, 'quiet');
  assert.ok(held.iron < match.iron && held.bound > 0);
  const bare = breathe({ ...match, iron: 0 }, 'quiet');
  assert.ok(bare.air.oxygen > held.air.oxygen);
  assert.ok(bare.air.methane < held.air.methane, 'with more oxygen more methane burns');
  const risen = breathe({ ...match, iron: 0 }, 'upwelling');
  assert.ok(risen.air.oxygen < bare.air.oxygen);
  // A free match has no iron, and its methane does not burn.
  assert.equal(breathe(begin(), null).iron, undefined);
});
test('la marea fa di un territorio una laguna', () => {
  const match = start();
  const next = breathe(match, 'tide');
  const wet = match.grounds.flatMap((ground, place) => (ground === next.grounds[place] ? [] : [place]));
  assert.deepEqual(wet, [next.wet]);
  assert.equal(next.grounds[next.wet], 'water');
  assert.ok(NEAR[next.wet].some(place => match.grounds[place] === 'water'));
});
test('l’ossigeno avvelena Fermenta e Messoria, meno nel fango, e la catalasi le salva', () => {
  const before = start();
  const place = homes(before, FERMENTA)[0];
  const clean = { ...before, grounds: before.grounds.with(place, 'mud') };
  const foul = { ...clean, air: { ...clean.air, oxygen: 17 } };
  const inMud = vigourAt(foul, FERMENTA, place) / vigourAt(clean, FERMENTA, place);
  assert.ok(Math.abs(inMud - 0.7) < 1e-9);
  const stony = match => ({ ...match, grounds: match.grounds.with(place, 'stone') });
  assert.equal(vigourAt(stony(foul), FERMENTA, place), 0);
  assert.equal(vigourAt(foul, VIRIDIA, place), vigourAt(clean, VIRIDIA, place));
  const safe = acquired(stony(foul), FERMENTA, 'catalase');
  assert.equal(vigourAt(safe, FERMENTA, place), vigourAt(stony(clean), FERMENTA, place));
});
test('si offrono tre mutazioni diverse, sempre le stesse per la stessa isola, e nessuna inutile', () => {
  const words = Object.keys(TRAIT_WORDS);
  for (const one of [...MUTATIONS, ...law.talents.flat()]) assert.ok(words.includes(one), one);
  for (let seed = 1; seed < 40; seed++)
    for (const species of law.present) {
      const match = start(seed);
      const three = offers(match, species);
      assert.equal(new Set(three).size, OFFERED);
      assert.deepEqual(three, offers(match, species));
      if (species === VIRIDIA) assert.ok(!three.includes('catalase'));
      if (species === ANHELA) assert.ok(!three.includes('flagellum'));
      const next = offers(acquired(match, species, three[0]), species);
      assert.ok(!next.includes(three[0]));
    }
});
test('ogni mutazione e ogni talento cambiano qualcosa', () => {
  const match = start();
  const place = homes(match, VIRIDIA)[0];
  const cold = { ...match, air: { ...match.air, methane: 9 } };
  assert.ok(warmth(cold) < match.best[VIRIDIA]);
  const than = (one, trait, species = VIRIDIA) =>
    vigourAt(acquired(one, species, trait), species, place) / vigourAt(one, species, place);
  assert.ok(than(cold, 'pigment') > 1);
  const poor = { ...match, air: { ...match.air, carbon: 12 } };
  assert.ok(than(poor, 'thrift') > 1);
  assert.equal(fate(0.65, match, VIRIDIA), 0);
  assert.equal(fate(0.65, acquired(match, VIRIDIA, 'division'), VIRIDIA), 1);
  const far = acquired(match, VIRIDIA, 'flagellum');
  assert.ok(targets(far, VIRIDIA, 'spread').length > targets(match, VIRIDIA, 'spread').length);
  // Viridia spreads three colonies, and nobody may spread more than its own.
  const free = targets(match, VIRIDIA, 'spread');
  assert.equal(seedsOf(match, VIRIDIA), 3);
  assert.ok(allows(match, VIRIDIA, 'spread', free.slice(0, 3)));
  assert.ok(!allows(match, ANHELA, 'spread', targets(match, ANHELA, 'spread').slice(0, 3)));
  const strange = free.find(one => match.grounds[one] !== 'water');
  const built = move(acquired(match, VIRIDIA, 'builder'), VIRIDIA, 'spread', [strange]);
  assert.equal(built.grounds[strange], 'water');
  // Who is anchored is not driven out.
  const mixed = only(match, [place, VIRIDIA, 1], [place, ANHELA, 1]);
  assert.equal(rival(mixed, VIRIDIA, place), ANHELA);
  assert.equal(rival(acquired(mixed, ANHELA, 'anchor'), VIRIDIA, place), null);
  // Four colonies of a species in a territory are enough for a virus, unless it finds none of them.
  const dense = only(match, [place, VIRIDIA, law.dense]);
  assert.equal(breathe(dense, 'quiet').sick.species, VIRIDIA);
  assert.equal(breathe(acquired(dense, VIRIDIA, 'biofilm'), 'quiet').sick, null);
  // A single colony of Fermenta survives in the mud, and one of Messoria dies.
  const mud = {
    ...match,
    grounds: match.grounds.with(place, 'mud'),
    air: { ...match.air, carbon: 0, methane: 0 },
  };
  assert.equal(colonies(breathe(only(mud, [place, FERMENTA, 1]), 'quiet'), place, FERMENTA), 1);
  assert.equal(colonies(breathe(only(mud, [place, MESSORIA, 1]), 'quiet'), place, MESSORIA), 0);
});
test('i sigilli si tengono finché l’isola vive, e i momenti si annunciano una volta sola', () => {
  assert.deepEqual(Object.keys(SEAL_WORDS), SEALS);
  const match = start();
  assert.deepEqual(held(match), ['alive']);
  const best = { ...match, scores: [9, 4, 4, 9, 0, 0], air: { ...match.air, oxygen: law.breathable } };
  assert.deepEqual(held(best), SEALS);
  assert.deepEqual(held({ ...best, over: 'lasted' }), SEALS);
  assert.deepEqual(held({ ...best, over: 'frozen' }), []);
  const kinds = (a, b) => moments(a, b).map(({ kind }) => kind);
  assert.deepEqual(kinds(match, { ...match, iron: 0 }), ['iron']);
  assert.deepEqual(kinds({ ...match, iron: 0 }, { ...match, iron: 0 }), []);
  assert.deepEqual(kinds(match, best), ['air']);
  assert.deepEqual(kinds(match, { ...match, air: { ...match.air, methane: 8 } }), ['cold']);
  assert.deepEqual(kinds(match, { ...match, air: { ...match.air, methane: 25 } }), ['hot']);
  const alone = only(match, [homes(match, VIRIDIA)[0], VIRIDIA, 2]);
  assert.deepEqual(kinds(match, alone), ['gone', 'gone', 'gone']);
  assert.ok(['iron', 'air', 'cold', 'hot', 'gone'].every(kind => kind in MOMENT_WORDS));
  assert.ok(law.signs.every(sign => sign in SIGN_WORDS));
  assert.equal(breathe(only(match, [homes(match, ANHELA)[0], ANHELA, 2]), 'quiet').over, 'lost');
});
test('ciò che si prevede accade, se gli altri stanno fermi', () => {
  const session = new Session({ scenario: 'oxidation' });
  while (session.now.species !== VIRIDIA) proceed(session);
  const seen = forecast(session);
  assert.deepEqual(Object.keys(seen), session.bookable);
  const next = awaited(session.match);
  assert.ok(seen.rest.more === 0 && seen.spread.more > 0);
  assert.ok(seen.spread.warmth < warmth(next), 'more of Viridia, less carbon');
  for (const place of targets(session.match, VIRIDIA, 'spread'))
    assert.ok([1, 0, -1].includes(prospect(session.match, VIRIDIA, 'spread', place)));
});
test('una partita dello scenario si riprende dalle sue decisioni, e chi immagina non la cambia', () => {
  const session = new Session({ scenario: 'oxidation', level: 'harsh', seed: 5 });
  for (let i = 0; i < 40; i++) proceed(session);
  const before = JSON.stringify([session.match, session.log]);
  const course = session.fork(session.match.eruptions);
  while (course.now)
    if (course.now.kind === 'breath') course.breathe();
    else course.decide(choose(course));
  assert.equal(JSON.stringify([session.match, session.log]), before);
  const again = replayed(JSON.parse(JSON.stringify(session.kept)));
  while (again.now?.kind === 'breath') again.breathe();
  while (session.now?.kind === 'breath') session.breathe();
  assert.deepEqual(again.match, session.match);
  assert.ok(session.log.some(choice => MUTATIONS.includes(choice)));
  assert.equal(replayed({ ...session.kept, log: ['catalase'] }), null);
});
test('l’umore dell’isola va da zero a uno, e non spegne il cielo', () => {
  const session = new Session({ scenario: 'oxidation' });
  const moods = [moodOf(session.match)];
  while (session.now) {
    proceed(session);
    moods.push(moodOf(session.match));
  }
  for (const mood of [...moods, between(moods[0], moods.at(-1), 0.5), moodOf(begin())]) {
    assert.ok(Object.values(mood).every(v => v >= 0 && v <= 1));
    for (const light of [true, false])
      for (const value of Object.values(skyWith(skyOf(light), mood)).flat())
        assert.ok(Number.isFinite(value));
  }
  assert.ok(moods[0].methane === 1 && moods[0].green === 1 && moods[0].blue === 0);
  assert.ok(moods.some(({ rust }) => rust > 0.5) && moods.some(({ frost }) => frost > 0.3));
});

/** A whole match in which Viridia decides with a policy. */
function played(seed, policy) {
  const session = new Session({ scenario: 'oxidation', seed });
  while (session.now)
    if (session.now.kind !== 'breath' && session.now.species === VIRIDIA) session.decide(policy(session));
    else proceed(session);
  return session.match;
}
const SEEDS = Array.from({ length: 24 }, (_, i) => 501 + i);
const rests = session =>
  session.now.kind === 'book' && session.bookable.includes('rest')
    ? 'rest'
    : session.now.action === 'rest' || choose(session);

test('chi sta fermo perde l’isola, chi bada al turno ottiene i tre sigilli qualche volta', () => {
  for (const seed of SEEDS) assert.equal(played(seed, rests).over, 'burnt');
  const greedy = SEEDS.map(seed => held(played(seed, choose)).length);
  const [three, lost] = [3, 0].map(many => greedy.filter(one => one === many).length / SEEDS.length);
  assert.ok(three >= 0.1 && three <= 0.5, `tre sigilli: ${three}`);
  assert.ok(lost <= 0.45, `isole perdute: ${lost}`);
});
