// The numbers quoted in chapter 3, «L’ordine senza selezione».
import test from 'node:test';
import assert from 'node:assert/strict';
import { WHEN } from '../../site/assets/figures/order/freeze.mjs';
import { rate, speed } from '../../site/assets/figures/order/branches.mjs';
import { OFTEN, SPREAD, SUMMITS } from '../../site/assets/figures/order/measured.mjs';
import { after, border, freezing, frozen, remains } from '../../site/assets/figures/order/model.mjs';
import { count } from '../../site/assets/figures/order/rules.mjs';
import { LEADS, RING } from '../../site/assets/figures/order/states.mjs';
import { lamps, network } from '../../site/assets/system/lamps.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { middle, near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { all, means, shown, says } = quoted('03-ordine.md');
const differing = ({ rows, twin }) => {
  const [a, b] = [rows.at(-1), twin.at(-1)];
  return a.filter((v, i) => v !== b[i]).length / a.length;
};

test('le cento lampade', () => {
  const runs = all('sentieri', {}, 300);
  near(runs.reduce((sum, [still]) => sum + still, 0) / 300, 0.76, 0.03, 'ferme');
  near(middle(runs.map(([, cycle]) => cycle)), 5, 1, 'ciclo');
  near(runs.filter(([, , touched]) => touched === 0).length / 300, 0.88, 0.05, 'errori spenti');
  const three = all('sentieri', { K: 3 }, 60);
  assert.ok(three.filter(([, cycle]) => cycle === 0).length > 50);
  assert.equal(String(2n ** 100n).length, 31);
  assert.equal(rounded(2 ** 49 / 1e14, 1), 5.6);
  assert.equal(rounded(2 ** 49 / 2 / 24 / 365.25 / 1e9), 32);
  says('un numero di trentuno cifre', 'trentadue miliardi di anni', 'ottantotto volte su cento');
});
test('i foglietti estratti a sorte', () => {
  /** The probability that every one of the steps leads to a slip not yet seen. */
  const allNew = (steps, slips) =>
    Array.from({ length: steps }, (_, i) => 1 - (i + 1) / slips).reduce((a, b) => a * b, 1);
  assert.equal(rounded(allNew(3, 8), 2), 0.41);
  assert.ok(allNew(21, 365) > 0.5 && allNew(22, 365) < 0.5);
  // The median length of the cycle: after r new slips the path comes back to any one of them.
  const slips = 2 ** 20;
  const back = [];
  for (let r = 1, left = 1; left > 1e-12; r++) {
    back.push((left * r) / slips);
    left *= 1 - r / slips;
  }
  const lengths = new Array(back.length + 1).fill(0);
  for (let r = back.length, tail = 0; r > 0; r--) lengths[r] = tail += back[r - 1] / r;
  let [length, sum] = [0, 0];
  while (sum < 0.5) sum += lengths[++length];
  near(length / Math.sqrt(slips), 0.5, 0.01, 'mediana del ciclo');
  says('Il prodotto è 0,41', 'in una stanza con ventitré persone');
});
test('perché si fermano', () => {
  assert.deepEqual(['constant', 'settled', 'open'].map(count), [2, 12, 2]);
  const upTo = pass => WHEN.filter(when => when <= pass).length;
  assert.deepEqual([0, 1, 3, 100].map(upTo), [16, 32, 58, 89]);
  let share = 0;
  for (let seed = 1; seed <= 200; seed++) {
    const net = network({ n: 100, K: 2, lit: 0.5 }, generator(seed));
    share += freezing(net).filter(when => when < Infinity).length / 200;
  }
  near(share, 59, 1);
  let [two, three] = [0, 0];
  for (let i = 0; i < 3000; i++) [two, three] = [frozen(two, 2), frozen(three, 3)];
  assert.ok(two > 0.99);
  assert.equal(rounded(three, 3), 0.012);
  near(frozen(0.3, 2), 0.7 ** 2 / 8 + 0.3 * 0.7 + 0.3 ** 2, 1e-12);
  assert.equal(RING.length, 5);
  assert.equal(LEADS.size, 8);
  const passes = [0];
  for (let i = 0; i < 3; i++) passes.push(frozen(passes[i], 2));
  assert.deepEqual(
    passes.slice(1).map(share => rounded(share, 3)),
    [0.125, 0.221, 0.297],
  );
  for (const share of passes) near(frozen(share, 2), share + (1 - share) ** 2 / 8, 1e-12);
  assert.equal(frozen(0, 3), 1 / 128);
  says('ne fermano in media 59', 'si arresta a 0,012', 'diventa 0,125, poi 0,221, poi 0,297');
});
test('la differenza fra due isole', () => {
  assert.equal(rounded(remains(3), 3), 0.382);
  near(remains(3), (3 - Math.sqrt(5)) / 2, 1e-9);
  assert.ok(after(1e-6, 3) > 1.4e-6 && after(0.2, 2) < 0.2);
  near(after(0.2, 2), 0.2 - 0.2 ** 2 / 2, 1e-12);
  near(after(1, 100), 0.5, 1e-12);
  // Sixty networks for each number of lamps watched: the figure rests on four hundred.
  for (const K of [2, 3, 4]) {
    const left = [];
    for (let seed = 1; seed <= 60; seed++)
      left.push(differing(lamps({ n: 400, K, lit: 0.5 }, 120, generator(seed))));
    const spread = left.filter(d => d > 0.05);
    near(spread.length / 60, OFTEN[K], 0.17, `K ${K}`);
    if (K > 2) near(spread.reduce((a, b) => a + b, 0) / spread.length, SPREAD[K], 0.03, `K ${K}`);
  }
});
test('la preferenza degli apprendisti', () => {
  assert.deepEqual(
    [border(4), 1 - border(4)].map(p => rounded(p, 3)),
    [0.854, 0.146],
  );
  assert.equal(rounded(border(8), 3), 0.933);
  const still = p => means('preferenza', { p }, 60)[1].mean;
  near(still(0.75), 0.15, 0.05);
  near(still(0.85), 0.89, 0.05);
  near(shown('preferenza', { p: border(4) })[0], 1, 0.01);
});
test('la padella e la specie sola', () => {
  const [up, down] = [0.02, -0.02].map(a => shown('padella', { a })[0]);
  near(up, speed(1.6), 1e-3);
  near(down, -up, 1e-9);
  near(shown('padella', { r: 0.8 })[0], 0, 1e-3);
  assert.ok(shown('padella', { a: -0.02, h: 0.05 })[0] > 0);
  assert.ok(Math.abs(rate(1.6)([speed(1.6)])[0]) < 1e-12);
  for (const [K, height] of SUMMITS.filter(([links]) => [0, 4, 23].includes(links)))
    near(means('altezza', { K }, 80)[0].mean, height, 0.015, `K ${K}`);
  assert.equal(rounded(Math.sqrt(100000)), 316);
  says('raggiunge 0,67', 'legami 0,71', 'si arresta a 0,62');
});
test('gli esercizi a mano', () => {
  const next = ([a, b]) => `${b}${a}${a | b}`;
  const leads = Array.from({ length: 8 }, (_, i) => i.toString(2).padStart(3, '0')).map(
    state => `${state} → ${next([...state].map(Number))}`,
  );
  says(leads.join(', '), '0,854 e 0,146');
  assert.equal(rounded(Math.sqrt(0.5), 2), 0.71);
});
