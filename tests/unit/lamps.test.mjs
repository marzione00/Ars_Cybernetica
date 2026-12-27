// The laboratory of the lamps of Kauffman: where a network leads, its basins, its rules, its errors.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHOLE,
  asState,
  character,
  crowd,
  evening,
  follow,
  map,
  nameOf,
  nested,
  patterns,
  resting,
  weave,
} from '../../site/assets/lamps/net.mjs';
import { next } from '../../site/assets/system/lamps.mjs';
import { generator } from '../../site/assets/system/random.mjs';

const net = (n, K, seed, kind = 'random') => weave({ n, K, lit: 0.5, kind }, seed);

test('la mappa degli stati comprende ogni stato una volta, e i suoi anelli si chiudono', () => {
  for (const K of [0, 1, 2, 3, 6])
    for (const seed of [1, 2, 3]) {
      const one = net(8, K, seed);
      const { to, where, basins } = map(one);
      assert.equal(to.length, 256);
      assert.equal(
        basins.reduce((sum, { size }) => sum + size, 0),
        256,
      );
      basins.forEach(({ cycle, size }, index) => {
        cycle.forEach((s, i) => assert.equal(to[s], cycle[(i + 1) % cycle.length]));
        assert.equal(where.filter(basin => basin === index).length, size);
      });
      to.forEach((s, from) => assert.equal(where[s], where[from]));
    }
});
test('una rete seguita da una sera arriva a uno degli anelli della mappa', () => {
  const one = net(WHOLE, 2, 361);
  const { where, basins } = map(one);
  assert.deepEqual(
    basins.map(({ cycle, size }) => [cycle.length, size]),
    [
      [7, 512],
      [3, 272],
      [2, 224],
      [2, 16],
    ],
  );
  for (const s of [0, 77, 500, 1023]) {
    const { states, entered } = follow(one, asState(s, WHOLE));
    const cycle = states.slice(entered);
    const { cycle: ring } = basins[where[s]];
    assert.equal(cycle.length, ring.length);
    assert.equal(nameOf(cycle), nameOf(ring.map(state => asState(state, WHOLE))));
  }
  const { found, lost } = patterns(one, 200, generator(3));
  assert.equal(lost, 0);
  assert.ok(found.length >= 3);
});
test('le lampade ferme non cambiano più', () => {
  const one = net(60, 2, 5);
  const course = follow(one, evening(60, generator(9)));
  const calm = resting(course);
  assert.ok(calm.reduce((a, b) => a + b, 0) > 20);
  let now = course.states.at(-1);
  const still = now;
  for (let t = 0; t < 50; t++) {
    now = next(now, one);
    now.forEach((value, i) => calm[i] && assert.equal(value, still[i]));
  }
  assert.equal(resting({ states: [], entered: null }), null);
});
test('il carattere di una regola', () => {
  assert.equal(character([1, 1, 1, 1]), 'constant');
  assert.equal(character([0, 1, 1, 1]), 'settled');
  assert.equal(character([0, 1, 1, 0]), 'open');
  assert.equal(character([1]), 'constant');
  const random = generator(4);
  for (let i = 0; i < 100; i++) assert.notEqual(character(nested(5, random)), 'open');
});
/** The share of networks in which an error is still alive, and wide, after a hundred strokes. */
function spread(K, kind) {
  let wide = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const one = net(200, K, seed, kind);
    const random = generator(seed + 99);
    let now = evening(200, random);
    for (let i = 0; i < 40; i++) now = next(now, one);
    let other = now.with(random.below(200), 2);
    other = other.map((value, i) => (value === 2 ? 1 - now[i] : value));
    for (let i = 0; i < 100; i++) [now, other] = [next(now, one), next(other, one)];
    wide += now.filter((value, i) => value !== other[i]).length > 10;
  }
  return wide / 40;
}
test('con regole annidate il bosco resta tranquillo anche con sei lampade osservate', () => {
  assert.ok(spread(6, 'nested') < 0.2);
  assert.ok(spread(6, 'random') > 0.7);
});
test('molte reti: la soglia si trova fra due e tre', () => {
  const last = K => [...crowd({ K, lit: 0.5 }, 30)].at(-1);
  const [two, three] = [2, 3].map(last);
  assert.ok(two.still > 0.6 && three.still < 0.2, `${two.still} ${three.still}`);
  assert.ok(two.spread < 0.2 && three.spread > 0.3, `${two.spread} ${three.spread}`);
});
