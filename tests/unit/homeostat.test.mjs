// The homeostat: against its rules, and the stability of random connections against what can be worked out by hand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chance, stable, together } from '../../site/assets/figures/search/stability.mjs';
import { homeostat } from '../../site/assets/system/homeostat.mjs';
import { generator } from '../../site/assets/system/random.mjs';

const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);

test('un’unità cambia i collegamenti soltanto oltre il limite, allo scoccare dell’ora', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const { levels, jumps, hours } = homeostat({ n: 5, strength: 2, joined: 1 }, 100, generator(seed));
    assert.equal(levels.length, 2 * hours + 1);
    for (const row of levels) assert.ok(row.every(v => Math.abs(v) <= 1.5 + 0.6));
    for (const { t, unit } of jumps) {
      assert.ok(Math.abs(t - Math.round(t)) < 1e-9);
      const after = levels[Math.round(2 * t)][unit];
      if (Math.round(t) % 24) assert.ok(Math.abs(after) > 1, `${seed} ${t} ${after}`);
    }
  }
});
test('senza collegamenti ogni scostamento si spegne da solo', () => {
  const { levels, jumps } = homeostat({ n: 4, strength: 2, joined: 0 }, 20, generator(3));
  assert.equal(jumps.length, 0);
  levels[0].forEach((v, i) => near(levels[10][i], v * Math.exp(-5), 0.002));
});
test('la stabilità di due unità è quella calcolata a mano', () => {
  assert.equal(
    stable([
      [-1, 1.5],
      [0.6, -1],
    ]),
    true,
  );
  assert.equal(
    stable([
      [-1, 1.5],
      [0.7, -1],
    ]),
    false,
  );
  assert.equal(
    stable([
      [-1, 2],
      [-2, -1],
    ]),
    true,
  );
  for (const c of [1.5, 2, 3]) {
    const p = 1 - (c ** 2 - 1 - 2 * Math.log(c)) / (2 * c ** 2);
    near(chance({ n: 2, strength: c, samples: 20000 }), p, 0.012, String(c));
  }
});
test('più gruppi insieme attendono il più lento', () => {
  near(together(0.25, 1), 4, 1e-6);
  // Two groups: the sum of the two waits less that of the first success of either.
  near(together(0.4, 2), 2 / 0.4 - 1 / (1 - 0.6 ** 2), 1e-6);
});
