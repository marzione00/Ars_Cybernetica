// The numbers quoted in chapter 10, «Le definizioni di Gaia».
import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRS } from '../../site/assets/figures/gaia/airs.mjs';
import { EMPTYING, powers } from '../../site/assets/figures/gaia/coins.mjs';
import { LASTING, RETURN } from '../../site/assets/figures/gaia/measured.mjs';
import { LEFT, SIXTY } from '../../site/assets/figures/gaia/observers.mjs';
import { FEW, LIVES, LONGEST, SHARE, SHORTEST, SPAN } from '../../site/assets/figures/gaia/sieve.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { feedbacks, follow, pushed, worlds } from '../../site/assets/system/worlds.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { means, shown, says } = quoted('10-gaia.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
const END = 121; // temperatures of a planet that has lasted

test('l’aria e i tempi di permanenza', () => {
  for (const { parts } of AIRS) assert.ok(Object.values(parts).reduce((a, b) => a + b) <= 100);
  assert.equal(rounded(3.7e19 / 8.4e15, -2), 4400);
  assert.equal(rounded(10 * Math.LN2, 1), 6.9);
  assert.ok(shown('metano')[0] < 1e-3);
  near(shown('metano', { a: 1 })[0], 1.9, 1e-6);
  says('4.400 anni', 'ne richiede 6,9');
});
test('le monete di Berner e Caldeira', () => {
  assert.equal(rounded(EMPTYING, 1), 1.6);
  near(10 ** -powers(100) / 1e18, 6.5, 0.1);
  near(shown('fortuna')[1], 10 ** powers(10), 1e-9);
  assert.equal(rounded(0.99 ** 62.5, 2), 0.53);
  assert.equal(rounded(0.99 ** 1875 * 1e9, 1), 6.5);
  assert.equal(rounded((1 - 2 ** (-1 / 1875)) * 1e4, 1), 3.7);
  says('una su sei miliardi di miliardi', '\\approx 0{,}53');
});
test('i pianeti a caso', () => {
  const [lived, again] = means('pianeti', {}, 60).map(({ mean }) => mean);
  near(lived, 0.07, 0.015);
  near(again, 0.4, 0.08);
  const luck = means('pianeti', { q: 0, d: 10 }, 60).map(({ mean }) => mean);
  near(luck[0], 0.07, 0.015);
  near(luck[1], luck[0], 0.04);
  assert.ok(means('regolati', {}, 20)[0].mean > 0.5);
  // The variance of the chances of success, from the two shares.
  assert.equal(rounded(0.07 * (0.4 - 0.07), 3), 0.023);
  assert.equal(rounded(0.07 * 0.93, 3), 0.065);
  says('sono circa sette su cento', 'ne riuscirebbero di nuovo quaranta su cento');
});
test('i pianeti ricominciati cento volte', () => {
  for (const [strength, accidents, shares] of [
    [0, 10, LASTING.chance],
    [20, 15, LASTING.mixed],
  ]) {
    const random = generator(77);
    const bins = new Array(11).fill(0);
    const planets = 250;
    for (let i = 0; i < planets; i++) {
      const nodes = feedbacks(strength, random);
      let times = 0;
      for (let k = 0; k < 100; k++) times += follow(nodes, { accidents, pull: 0 }, random).length === END;
      bins[Math.ceil(times / 10)] += 1 / planets;
    }
    bins.forEach((share, i) => near(share, shares[i], 0.09, `${strength} ${i}`));
    near(
      shares.reduce((a, b) => a + b, 0),
      1,
      0.005,
    );
  }
});
test('il termostato che non esiste', () => {
  const { courses, lived, end } = worlds({ n: 8000, strength: 0, accidents: 10, pull: 0 }, generator(5));
  assert.equal(end + 1, END);
  const [sum, count] = [new Array(7).fill(0), new Array(7).fill(0)];
  courses.forEach((course, i) => {
    if (lived[i])
      for (let k = 0; k + 4 <= end; k += 4) {
        const band = Math.floor((course[k] + 10) / 10);
        sum[band] += course[k + 4] - course[k];
        count[band]++;
      }
  });
  RETURN.forEach((change, i) => near(sum[i] / count[i], change, 1, `${i}`));
  assert.equal(LEFT, 5);
  assert.equal(SIXTY.amount, 60);
  near(pushed([0, 10, 0, 0, 0, 0, 0, 0], 5), 5, 1e-9);
});
test('la durata degli assetti', () => {
  assert.equal(rounded(Math.sqrt(SHORTEST * LONGEST)), 32);
  near((500 - 1) / 999, 0.5, 0.001);
  assert.equal(LIVES.length, 18);
  assert.deepEqual([FEW, rounded(SHARE, 1)], [4, 0.9]);
  assert.ok(SPAN > 2400);
});
