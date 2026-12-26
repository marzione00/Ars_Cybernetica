// The numbers quoted in chapter 10, «Il mondo delle margherite».
import test from 'node:test';
import assert from 'node:assert/strict';
import { DOWN, ENDS, UP } from '../../site/assets/figures/daisies/memory.mjs';
import {
  bare,
  both,
  degreesOf,
  follow,
  growth,
  settle,
  sweep,
} from '../../site/assets/figures/daisies/model.mjs';
import { CASES } from '../../site/assets/figures/daisies/nearby.mjs';
import { QUICKNESS } from '../../site/assets/figures/daisies/yielding.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { shown, says } = quoted('10-daisyworld.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);

test('la serra sotto tre stelle', () => {
  const at = L => shown('margherite', { L }).map(v => rounded(v, 1));
  assert.deepEqual(at(1), [21.9, 26.9, 17.5, 27.5]);
  assert.deepEqual(at(0.8).slice(0, 2), [24.5, 10.6]);
  assert.deepEqual(at(1.2).slice(0, 2), [20.2, 40.9]);
  for (const L of [0.8, 1.2]) near(at(L)[2], 17.5, 0.2);
});
test('le due varietà che convivono', () => {
  const { half, ground, ends } = both();
  assert.deepEqual([half, rounded(ground, 3), rounded(growth(17.5), 3)], [5, 0.327, 0.918]);
  assert.deepEqual(
    ends.map(({ back, degrees, light }) => [rounded(back, 3), rounded(degrees, 1), rounded(light, 2)]),
    [
      [0.332, 25.9, 0.74],
      [0.668, 19.1, 1.36],
    ],
  );
  // The exercise: colours that differ less.
  const less = both({ white: 0.65, black: 0.35 });
  assert.deepEqual(
    [22.5 - less.half, rounded(less.ground, 3), rounded(growth(19.5), 3)],
    [19.5, 0.309, 0.971],
  );
  assert.deepEqual(
    less.ends.map(({ back, degrees, light }) => [rounded(back, 3), rounded(degrees, 1), rounded(light, 2)]),
    [
      [0.396, 24.6, 0.8],
      [0.604, 20.4, 1.16],
    ],
  );
  says('0,74 nel primo caso e 1,36 nel secondo', 'Le luci corrispondenti sono 0,80 e 1,16');
});
test('la stella che si accende e quella che si spegne', () => {
  near(ENDS.last, 1.55, 0.03);
  near(ENDS.back, 1.22, 0.03);
  assert.ok(UP.at(-1).degrees > 65 && DOWN.length === UP.length);
  assert.ok(shown('stella', { a: 0.6, z: 1.5 })[0] > 60);
  assert.ok(shown('stella', { a: 1.7, z: 1.3 })[0] < 2);
  assert.ok(shown('stella', { a: 1.7, z: 1.1 })[0] > 60);
  near(bare(1.6) - bare(0.8), 53.7, 0.1);
});
test('l’effetto sul proprio posto', () => {
  const mixed = shown('vicino', { q: 0 })[0];
  near(mixed, bare(1.1), 0.01);
  near(mixed, 34, 0.5);
  near(shown('vicino')[0], 21, 0.2);
  near(shown('vicino', { q: 5 })[0], 22.3, 0.2);
  assert.ok(shown('vicino', { q: -20 })[0] > bare(1.1) + 5);
  assert.deepEqual(CASES, [20, 0, -20]);
  // With a slight effect the temperature changes less, and over a narrower range of lights.
  const change = local => degreesOf(0.85, settle(0.85, { local })) - degreesOf(1.1, settle(1.1, { local }));
  assert.ok(change(5) < 0.5 && change(20) > 2);
});
test('i fiori che si adattano', () => {
  near(shown('adattarsi')[0], 20.6, 0.2);
  assert.ok(shown('adattarsi', { k: 0.05 })[0] > 60 && shown('adattarsi', { k: 0.05 })[1] > 67);
  const last = QUICKNESS.map(quickness => follow(quickness).at(-1)[1]);
  assert.ok(last[0] > 60 && last[1] < 35 && last[2] > 85);
});
test('i fiori grigi', () => {
  const grey = cost => degreesOf(1.2, settle(1.2, { cost }, [0.01, 0.01, 0.01]));
  assert.deepEqual(
    [0, 0.1, 0.2].map(cost => rounded(grey(cost), 1)),
    [22.9, 26.3, 29.5],
  );
  const [{ state }] = sweep([1], {}, [0.01, 0.01, 0.01]);
  assert.equal(state.length, 3);
  says('dà 22,9 gradi', 'si assesta a 26,3 gradi', 'a 29,5');
});
