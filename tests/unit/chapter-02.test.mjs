// The numbers quoted in chapter 2, «Cercare senza conoscere».
import test from 'node:test';
import assert from 'node:assert/strict';
import { PLANS } from '../../site/assets/figures/search/apart.mjs';
import { EARLY, LATE, TURNED } from '../../site/assets/figures/search/course.mjs';
import { TABLE } from '../../site/assets/figures/search/game.mjs';
import { GROUPS, JOINED, STABLE } from '../../site/assets/figures/search/measured.mjs';
import { chance } from '../../site/assets/figures/search/stability.mjs';
import { waiting } from '../../site/assets/figures/search/trials.mjs';
import { WEATHERS, least } from '../../site/assets/figures/search/variety.mjs';
import { ENDS, lost, made } from '../../site/assets/figures/search/body.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { all, means, shown, says } = quoted('02-omeostato.md');

test('le quattro vasche', () => {
  assert.equal(25 ** 4, 390625);
  const jumps = all('vasche', {}, 300).map(([count]) => count);
  near(jumps.filter(count => count <= 2).length / 300, 0.5, 0.08);
  assert.ok(jumps.some(count => count >= 10 && count <= 20) && jumps.includes(0));
  assert.ok(means('vasche', {}, 300)[1].mean > 0.95);
  assert.deepEqual([EARLY.length, LATE.length, LATE[0].t - TURNED], [4, 7, 7]);
  assert.deepEqual(
    EARLY.map(({ t }) => t),
    [1, 1, 2, 2],
  );
  says('390.625', 'Per sette ore nulla cambiò', 'Dopo sette cambiamenti');
});
test('la probabilità di una combinazione stabile', () => {
  const pair = c => 1 - (c ** 2 - 1 - 2 * Math.log(c)) / (2 * c ** 2);
  assert.deepEqual(
    [pair(2), pair(3)].map(p => rounded(p, 2)),
    [0.8, 0.68],
  );
  const share = (c, n) => STABLE[c].find(([units]) => units === n)[1];
  assert.deepEqual(
    [4, 6, 8].map(n => Math.round(100 * share(2, n))),
    [40, 11, 1],
  );
  near(chance({ n: 4, samples: 10000 }), share(2, 4), 0.0006);
  near(chance({ n: 8, strength: 1, samples: 4000 }), share(1, 8), 0.02);
  near(chance({ n: 12, joined: 0.2, samples: 4000 }), JOINED[12][2], 0.0006);
  near(chance({ n: 4, samples: 20000, seed: 9 }), GROUPS[4], 0.012);
  near(chance({ n: 8, samples: 20000, seed: 9 }), GROUPS[8], 0.003);
  assert.deepEqual(
    [1 / GROUPS[4], 1 / GROUPS[8]].map(v => rounded(v, v > 20 ? 0 : 1)),
    [2.5, 77],
  );
  assert.equal(rounded(waiting(GROUPS[4], 5), 3), 0.075);
  assert.deepEqual(
    PLANS.map(({ row }) => rounded(row)),
    [77, 5, 5],
  );
  assert.deepEqual(
    PLANS.slice(1).map(({ side }) => rounded(side, 1)),
    [3.4, 1.8],
  );
  assert.equal(String(2n ** 1000n).length, 302);
  says('lo sono quaranta su cento', 'si ottiene 3,4', 'si ottiene 1,8', 'trecentodue cifre');
});
test('otto vasche, con tutti i tubi e con pochi', () => {
  const [full, few] = [{}, { g: 0.25 }].map(params =>
    means('piu_vasche', params, 120).map(({ mean }) => mean),
  );
  assert.ok(full[0] > 200 && full[1] < 0.5);
  assert.ok(few[0] < 5 && few[1] > 0.9);
});
test('la varietà necessaria', () => {
  // In a column all the outcomes differ: no strategy can leave fewer than a third of the weathers.
  for (const column of [0, 1, 2]) assert.equal(new Set(TABLE.map(row => row[column])).size, 6);
  let fewest = Infinity;
  for (let plan = 0; plan < 3 ** 6; plan++) {
    const outcomes = TABLE.map((row, i) => row[Math.floor(plan / 3 ** i) % 3]);
    fewest = Math.min(fewest, new Set(outcomes).size);
  }
  assert.equal(fewest, 2);
  assert.deepEqual([1, 4, 12, WEATHERS].map(least), [24, 6, 2, 1]);
  near(shown('persiane')[0], 6, 1e-9);
  assert.equal(2 ** 10, 1024);
});
test('gli esercizi a mano', () => {
  assert.equal(rounded(0.8 ** 10, 2), 0.11);
  assert.equal(rounded(Math.log2(30) - Math.log2(5), 2), 2.58);
  says('\\approx 0{,}11', '\\approx 2{,}58');
});
test('un corpo a cui manchi una risposta', () => {
  const blood = params => shown('corpo', params)[0];
  near(blood({ F: 0 }), 36.4, 0.1);
  near(blood({ F: 0, b: 0 }), 21.2, 0.1);
  near(blood({ F: 40, s: 0 }), 42.9, 0.1);
  for (const F of [20, 27, 33]) near(blood({ F }), 37, 0.4);
  near(blood({ F: 27, b: 0, s: 0 }), blood({ F: 27 }), 0.01);
  assert.deepEqual(
    Object.values(ENDS).map(v => rounded(v, 1)),
    [-3, 27, 33.7, 53.7],
  );
  near(made(ENDS.shivering), 400, 1e-9);
  near(lost(ENDS.sweating), 600, 1e-9);
  says('scende in sei ore a ventuno', 'quasi a quarantatré');
});
