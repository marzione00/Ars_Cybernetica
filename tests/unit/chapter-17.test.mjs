// The numbers quoted in chapter 17, «Le soglie del clima».
import test from 'node:test';
import assert from 'node:assert/strict';
import { CASES, course, jumps } from '../../site/assets/figures/thresholds/chorus.mjs';
import { AFTER, NEEDED } from '../../site/assets/figures/thresholds/escape.mjs';
import {
  CAPACITY,
  FOLDS,
  MELTING,
  albedo,
  balances,
  slowness,
} from '../../site/assets/figures/thresholds/model.mjs';
import { DOWN, UP } from '../../site/assets/figures/thresholds/return.mjs';
import { LEVELS, rounds } from '../../site/assets/figures/thresholds/rounds.mjs';
import { FOLLOWED } from '../../site/assets/figures/thresholds/tuned.mjs';
import { ground } from '../../site/assets/figures/thresholds/valley.mjs';
import { memory } from '../../site/assets/figures/thresholds/warning.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { FOLDS as GRAZING, rests } from '../../site/assets/figures/thresholds/grazing.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { frames, shown, says } = quoted('17-instabilita.md');

test('i tre equilibri', () => {
  assert.deepEqual(
    balances().map(({ degrees }) => rounded(degrees)),
    [-40, -8, 15],
  );
  assert.deepEqual(
    balances().map(({ stable }) => stable),
    [true, false, true],
  );
  near(shown('bilancio', { a: -7 })[0], 14.6, 0.1);
  near(shown('bilancio', { a: -9 })[0], -39.8, 0.1);
  // The loop of the ice against that of the heat emitted, at the middle temperature.
  const slope = (albedo(-8.01) - albedo(-7.99)) / 0.02;
  assert.equal(rounded(slope, 3), 0.02);
  const cooling = kelvins => 4 * 0.61 * 5.67e-8 * kelvins ** 3;
  assert.deepEqual(
    [288, 265].map(kelvins => rounded(cooling(kelvins), 1)),
    [3.3, 2.6],
  );
  assert.equal(CAPACITY, 10);
});
test('l’andata e il ritorno', () => {
  assert.equal(rounded(1 - FOLDS.warm[1], 2), 0.11);
  assert.equal(rounded(FOLDS.cold[1], 2), 1.25);
  assert.ok(shown('andata')[0] < -50);
  assert.ok(shown('andata', { a: 0.8, z: 1.2, c: -40 })[0] < -25);
  assert.ok(shown('andata', { a: 0.8, z: 1.35, c: -40 })[0] > 30);
  assert.ok(DOWN[0][1] > 30 && UP[0][1] < -50);
  // The temperate valley is there with the light of today, and gone with twelve per cent less.
  const rising = list =>
    list.filter(([d]) => d > -5 && d < 10).some(([, v], i, all) => i && v < all[i - 1][1]);
  assert.ok(rising(ground(1)) && !rising(ground(0.885)));
});
test('l’uscita dal ghiaccio', () => {
  assert.equal(rounded(NEEDED, 1), 7.6);
  near(2 ** NEEDED, 190, 5);
  near(AFTER, 32, 1);
  assert.ok(MELTING[0] < -20 && MELTING[0] > -22);
  says('sette raddoppi e mezzo, cioè circa centonovanta volte');
});
test('il termostato che non trova riposo', () => {
  const crossings = list => list.filter(([, d], i) => i && d > -8 !== list[i - 1][1] > -8).length;
  const [calm, restless] = LEVELS.map(volcanoes => crossings(rounds(volcanoes)));
  assert.equal(calm, 0);
  assert.ok(restless >= 4);
  const degrees = frames('ghiacci').map(({ values }) => values.get('T'));
  assert.ok(Math.min(...degrees) < -40 && Math.max(...degrees) > 15);
  near(shown('ghiacci', { V: 1 })[0], 15, 0.5);
});
test('il ritmo e il disordine', () => {
  assert.deepEqual(
    CASES.map(([signal, noise]) => jumps(course(signal, noise)) >= 8),
    [false, false, true],
  );
  const states = (params = {}) => frames('coro', params).map(({ values }) => values.get('x'));
  assert.ok(Math.min(...states()) < -0.9 && Math.min(...states({ d: 0 })) > 0.5);
  assert.ok(Math.min(...states({ s: 0 })) > 0);
  // The agreement with a wholly random disorder: thirty periods for each intensity, the figure rests on four hundred.
  const random = generator(3);
  const normal = () => Math.sqrt(-2 * Math.log(1 - random.share())) * Math.cos(2 * Math.PI * random.share());
  for (const [noise, share] of FOLLOWED.filter(([v]) => [0.2, 0.6, 1].includes(v))) {
    let [x, sum] = [1, 0];
    const [by, steps] = [0.02, 150000];
    for (let i = 0; i < steps; i++) {
      const push = Math.cos((2 * Math.PI * i * by) / 100);
      x += by * (x - x ** 3 + 0.25 * push) + noise * Math.sqrt(by) * normal();
      sum += Math.sign(x) * Math.sign(push);
    }
    near(sum / steps, share, 0.15, `disordine ${noise}`);
  }
});
test('il rallentamento prima del salto', () => {
  assert.equal(rounded(memory(1), 1), 3.3);
  near(memory(0.9), 8, 0.3);
  assert.ok(memory(FOLDS.warm[1] + 0.0002) > 25);
  const [now, close] = [{}, { L: 0.892 }].map(params => Math.abs(shown('ritorno', params)[0]));
  assert.ok(now < 0.02 && close > 1);
  near(balances({ light: 0.9 }).at(-1).degrees, 14.6 - 10, 0.5);
  assert.ok(slowness(14.6, 1) > 0);
});
test('gli esercizi a mano', () => {
  const kelvins = light => (((1361 / 4) * light * 0.7) / (0.61 * 5.67e-8)) ** 0.25;
  assert.deepEqual([rounded(kelvins(1)), rounded(kelvins(0.89), 1)], [288, 279.8]);
  near(balances({ light: 0.89 })[0].degrees, -46, 0.7);
  for (const [years, values] of [
    [3.32, [1.48, 1.1, 0.81]],
    [8.58, [1.78, 1.58, 1.41]],
  ])
    values.forEach((value, i) => near(2 * Math.exp(-(i + 1) / years), value, 0.01));
  assert.deepEqual(
    [0.74, 0.89].map(ratio => rounded(-1 / Math.log(ratio), 1)),
    [3.3, 8.6],
  );
});
test('lo stesso numero di ricci e due fondali', () => {
  const { shown: bench, says: tells } = quoted('17-instabilita.md');
  assert.deepEqual(
    [bench('ricci')[0], bench('ricci', { v: 1.5 })[0]].map(v => rounded(v, 1)),
    [7.3, 0.7],
  );
  assert.deepEqual(
    rests(2).map(v => rounded(v, 1)),
    [0.7, 2, 7.3],
  );
  near(GRAZING.lost, 2.6, 0.05);
  near(GRAZING.regained, 1.8, 0.05);
  tells('si ferma a 7,3', 'fino a 0,7');
});
