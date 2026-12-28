// The game «Coabitanti»: its rules, a match step by step, the players without a reader.
import test from 'node:test';
import assert from 'node:assert/strict';
import { breathe } from '../../site/assets/game/breath.mjs';
import { ACTIONS, EACH, TRACK, allows, move, rival, targets } from '../../site/assets/game/moves.mjs';
import { choose } from '../../site/assets/game/rivals.mjs';
import {
  GASES,
  LANDS,
  MANY,
  NEAR,
  PLACES,
  ROOM,
  SPECIES,
  VOLCANO,
  begin,
  colonies,
  crowd,
  homes,
  linked,
  lives,
  total,
  vigour,
  warmth,
} from '../../site/assets/game/rules.mjs';
import { Session, replayed } from '../../site/assets/game/session.mjs';
import { deserted, cleared, settle } from '../../site/assets/game/settlers.mjs';
import { played } from '../../site/assets/game/trials.mjs';
import { generator } from '../../site/assets/system/random.mjs';

const sum = list => list.reduce((a, b) => a + b, 0);
const every = [...SPECIES.keys()];
const PERSON = every.map(() => 'person');
/** A match with some colonies more: [place, species, how many]. */
function peopled(match, ...more) {
  const living = match.living.slice();
  for (const [place, species, many] of more) living[place * MANY + species] = many;
  return { ...match, living };
}

test('l’isola ha trentasei territori intorno a un vulcano che nessuno abita', () => {
  assert.equal(PLACES.length, 37);
  assert.deepEqual(PLACES[VOLCANO], [0, 0]);
  assert.deepEqual(NEAR[VOLCANO], []);
  for (const place of LANDS) {
    assert.ok(!NEAR[place].includes(VOLCANO) && !NEAR[place].includes(place));
    for (const other of NEAR[place]) assert.ok(NEAR[other].includes(place));
  }
  for (let seed = 1; seed < 40; seed++) {
    const start = begin({ seed });
    for (const species of every) {
      assert.equal(total(start, species), 4);
      assert.equal(homes(start, species).length, 2);
    }
    assert.equal(crowd(start, VOLCANO), 0);
  }
});
test('ogni scarto è il cibo di qualcuno, tranne le nubi', () => {
  const food = new Set(SPECIES.map(({ eats }) => eats));
  for (const { gives } of SPECIES) assert.ok(gives === 'clouds' || food.has(gives), gives);
  assert.deepEqual([...food].sort(), [...GASES].sort());
  for (const a of every) {
    assert.ok(!linked(a, a));
    assert.ok(every.some(b => linked(a, b)));
  }
});
test('la materia dell’aria si conserva, tranne ciò che il vulcano aggiunge e le nubi portano via', () => {
  const start = begin({ seed: 4 });
  const amount = ({ air }) => sum(GASES.map(gas => air[gas]));
  const after = breathe(start, null);
  assert.ok(Math.abs(amount(after) + after.clouds - amount(start) - 1.5) < 1e-9);
  assert.ok(Math.abs(amount(breathe(start, 'gas')) - amount(after) - 4) < 1e-9);
  assert.ok(Math.abs(warmth(breathe(start, 'ash')) - warmth(after) + 5) < 1e-9);
  const cloudless = { ...after, rules: { ...after.rules, clouds: false } };
  assert.ok(after.clouds > 0 && warmth(cloudless) > warmth(after));
});
test('chi vive bene genera, chi vive male scompare, e nessun territorio trabocca', () => {
  const start = begin({ seed: 2 });
  const [place] = homes(start, 0);
  const happy = { ...start, best: start.best.with(0, Math.round(warmth(start))) };
  assert.equal(colonies(breathe(happy, null), place, 0), 3);
  const unhappy = { ...start, best: start.best.with(0, 40) };
  assert.equal(colonies(breathe(unhappy, null), place, 0), 1);
  const asleep = move(unhappy, 0, 'rest', true);
  assert.equal(colonies(breathe(asleep, null), place, 0), 2);
  const full = peopled(happy, [place, 0, 3], [place, 1, 3]);
  assert.ok(crowd(breathe(full, null), place) <= ROOM);
});
test('il virus dimezza la popolazione più fitta, e chi sopravvive lo ricorda per due turni', () => {
  const start = begin({ seed: 2 });
  const [place] = homes(start, 0);
  const calm = { ...start, best: start.best.map(() => Math.round(warmth(start))) };
  const dense = peopled(calm, [place, 0, 6]);
  const after = breathe(dense, null);
  assert.deepEqual(after.sick, { place, species: 0 });
  assert.equal(colonies(after, place, 0), 3);
  assert.equal(after.immune[0], 2);
  const again = peopled(after, [place, 0, 6]);
  assert.equal(breathe(again, null).sick, null);
  assert.equal(breathe({ ...dense, rules: { clouds: true, viruses: false } }, null).sick, null);
});
test('due specie fuse vivono bene anche sul terreno dell’altra', () => {
  const start = begin({ seed: 3 });
  const meadow = LANDS.find(place => start.grounds[place] === 'meadow' && !crowd(start, place));
  const match = peopled(start, [meadow, 0, 1], [meadow, 1, 1]);
  assert.deepEqual(targets(match, 0, 'join'), [1]);
  const joined = move(match, 0, 'join', 1);
  assert.deepEqual([joined.unions[0], joined.unions[1]], [1, 0]);
  const life = lives(match);
  assert.ok(vigour(joined, 0, meadow, life[0]) > vigour(match, 0, meadow, life[0]) * 1.4);
  assert.deepEqual(targets(joined, 1, 'join'), []);
  assert.equal(rival(joined, 1, meadow), null, 'non contende il posto a chi le è unita');
});
test('la pista basta sempre, e le scelte vengono da chi ha meno punti', () => {
  assert.ok(sum(Object.values(TRACK)) > EACH * MANY);
  const session = played({ seed: 5 });
  assert.equal(session.match.over ? session.records.length : 0, session.match.turn + 1);
  const middle = new Session({ seed: 5 });
  while (middle.match.turn < 3) {
    if (middle.now.kind === 'breath') middle.breathe();
    else middle.decide(choose(middle));
  }
  const points = middle.order.map(species => middle.match.scores[species]);
  assert.deepEqual(
    points,
    [...points].sort((a, b) => a - b),
  );
});
/** A choice at random among those that are allowed now. */
function wild({ now: { kind, species, action }, match, bookable }, random) {
  const pick = list => list[random.below(list.length)];
  if (kind === 'book') return pick(bookable);
  if (action === 'rest') return true;
  const free = targets(match, species, action);
  if (!free.length) return null;
  return action === 'spread' ? [pick(free)] : pick(free);
}
test('ogni mossa rispetta le regole, anche la più insensata', () => {
  const random = generator(9);
  const sound = ({ match }) => {
    for (const place of LANDS) assert.ok(crowd(match, place) <= ROOM);
    assert.equal(crowd(match, VOLCANO), 0);
    for (const gas of GASES) assert.ok(match.air[gas] >= 0);
  };
  for (let seed = 1; seed <= 25; seed++) {
    const session = new Session({ seed, players: PERSON });
    while (session.now) {
      if (session.now.kind === 'breath') session.breathe();
      else {
        const choice = wild(session, random);
        assert.ok(session.accepts(choice));
        session.decide(choice);
      }
      sound(session);
    }
    assert.ok(session.match.turn <= session.match.law.turns);
  }
});
test('ciò che viene da fuori è accettato soltanto se è una mossa', () => {
  const start = begin({ seed: 6 });
  const bad = [
    undefined,
    null,
    '',
    '3',
    NaN,
    Infinity,
    -1,
    1.5,
    VOLCANO,
    37,
    [],
    [VOLCANO],
    [0, 0, 0],
    ['0'],
    {},
    () => 0,
  ];
  for (const action of ACTIONS.filter(one => one !== 'rest'))
    for (const to of bad)
      if (!(action === 'adapt' && to === -1))
        assert.equal(allows(start, 0, action, to), false, `${action} ${String(to)}`);
  assert.equal(allows(start, 0, 'adapt', 3), true);
  assert.equal(allows(start, 0, 'adapt', 4), false);
});
test('una partita si riprende, si annulla e si racconta di nuovo dalle sue decisioni', () => {
  const session = played({ seed: 12 });
  const again = replayed(session.kept);
  while (again.now?.kind === 'breath') again.breathe();
  assert.deepEqual(again.match, session.match);
  const half = session.back(30);
  assert.equal(half.log.length, 30);
  assert.deepEqual(half.log, session.log.slice(0, 30));
  assert.equal(replayed({ ...session.kept, log: session.log.with(3, 'volare') }), null);
  assert.equal(replayed({ ...session.kept, log: [...session.log, 'rest'] }), null);
});
test('sul tavoliere ogni colonia ha il suo posto, e lo conserva', () => {
  const start = begin({ seed: 8 });
  const posts = deserted();
  assert.equal(settle(posts, start, 0).length, 4 * MANY);
  assert.deepEqual(settle(posts, start, 1), []);
  const where = (place, species) => posts[place].findIndex(one => one?.species === species);
  const [place] = homes(start, 2);
  const first = where(place, 2);
  const later = peopled(start, [place, 2, 1], [place, 4, 2]);
  const changes = settle(posts, later, 10);
  assert.equal(changes.filter(({ born }) => !born).length, 1);
  assert.equal(changes.filter(({ born }) => born).length, 2);
  assert.equal(where(place, 2), first);
  assert.equal(cleared(posts, 11, 100), true);
  assert.equal(cleared(posts, 500, 100), false);
  for (const one of LANDS) assert.equal(posts[one].filter(Boolean).length, crowd(later, one));
});
