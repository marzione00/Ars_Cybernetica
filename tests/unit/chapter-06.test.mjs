// The numbers quoted in chapter 6, «La soglia del contagio».
import test from 'node:test';
import assert from 'node:assert/strict';
import { epidemic } from '../../site/assets/figures/contagion/exhaustion.mjs';
import { finalSize, observed } from '../../site/assets/figures/contagion/size.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { shown, means, all, says } = quoted('06-contagio.md');
const MACHINES = 400;

test('i due equilibri e la soglia', () => {
  assert.equal(rounded(shown('bilancio')[0], 3), 0.5);
  assert.equal(rounded(shown('bilancio', { R: 5 })[0], 3), 0.8);
  assert.ok(shown('bilancio', { R: 0.9 })[0] < 0.02);
});
test('il contagio che si esaurisce', () => {
  assert.equal(rounded(shown('passaggio')[0], 2), 0.2);
  assert.equal(rounded(finalSize(2), 3), 0.797);
  assert.equal(finalSize(1), 0);
  assert.equal(rounded(Math.max(...epidemic().map(({ y }) => y)), 2), 0.15);
  assert.equal(rounded(finalSize(4) - finalSize(3), 2), 0.04);
  assert.equal(rounded(finalSize(1.5), 2), 0.58);
  assert.ok(Math.abs(observed(2, 200) - finalSize(2)) < 0.01);
  says(
    'il 20% delle macchine',
    '0{,}797',
    'il 15% con',
    'quattro macchine su cento',
    'risparmia cinquantotto',
  );
});
test('la seconda scheda e la prima', () => {
  const struck = all('vicini').map(([share]) => share * MACHINES);
  assert.deepEqual([rounded(struck[0]), rounded(shown('vicini')[1]), struck[1]], [285, 38, 1]);
  const large = struck.filter(n => n > 2);
  assert.deepEqual([large.length, Math.min(...large), Math.max(...large)], [19, 285, 323]);
  assert.equal(rounded(means('vicini')[0].mean, 2), 0.48);
  // The probability that the line dies out solves q = (1 − exp(−4 (1 − q))) / (4 (1 − q)).
  let q = 0.3;
  for (let i = 0; i < 200; i++) q = (1 - Math.exp(-4 * (1 - q))) / (4 * (1 - q));
  assert.equal(rounded(q, 2), 0.36);
  const stopped = all('vicini', {}, 2000).filter(([share]) => share < 0.1).length / 2000;
  assert.ok(Math.abs(stopped - q) < 0.04, String(stopped));
  says('generate 284', 'trentotto', 'undici campioni su trenta', 'fra 285 e 323', '48%', '0{,}36');
});
test('il vicinato', () => {
  const mean = p => rounded(means('vicini', { p }, 600)[0].mean * MACHINES);
  assert.deepEqual([mean(0), mean(0.05), mean(1)], [65, 138, 192]);
  const days = p => {
    const held = all('vicini', { p }, 600).filter(([share]) => share > 0.1);
    return held.reduce((sum, [, day]) => sum + day, 0) / held.length;
  };
  assert.ok(days(0) > days(1) + 8);
  says('65 macchine contro le 192', 'da 65 a 138');
});
test('le macchine più collegate', () => {
  const mean = (params, times) => means('depositi', params, times).map(one => one.mean);
  const [chance, chosen] = mean({}, 2000);
  const [others, few] = mean({}, 200).slice(2);
  assert.ok(Math.abs(chance - 0.38) < 0.015 && Math.abs(chosen - 0.01) < 0.002);
  assert.deepEqual(
    [others, few].map(v => rounded(v, 1)),
    [7.7, 1.5],
  );
  const bare = mean({ q: 0 }, 2000);
  assert.ok(Math.abs((bare[0] + bare[1]) / 2 - 0.51) < 0.01 && bare[2] > 8);
  says('il 38% delle macchine', 'il 51% di', 'altri 1,5', 'i 7,7 del primo');
});
test('il segnale di arresto', () => {
  assert.equal(shown('allarme', { s: 0 })[0] * MACHINES, 330);
  assert.equal(shown('allarme')[0] * MACHINES, 6);
  const mean = params => means('allarme', params)[0].mean;
  assert.deepEqual(
    [mean({ s: 0 }), mean({}), mean({ s: 1 })].map(v => rounded(v, 3)),
    [0.591, 0.032, 0.075],
  );
  assert.equal(means('allarme')[0].most * MACHINES, 59);
  assert.deepEqual(
    [mean({ b: 0.5 }), mean({ b: 0.5, s: 8 })].map(v => rounded(v, 2)),
    [0.21, 0.04],
  );
  says('330 macchine', 'dal 59 al 3%', 'tredici macchine', 'al 7,5%', 'al 21%', 'al 4%');
});
