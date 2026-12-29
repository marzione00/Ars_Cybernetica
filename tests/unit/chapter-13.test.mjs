// The numbers quoted in chapter 13, «La formazione delle comunità».
import test from 'node:test';
import assert from 'node:assert/strict';
import { left } from '../../site/assets/figures/wood/area.mjs';
import { APART, LAST } from '../../site/assets/figures/wood/horn.mjs';
import { after, balance } from '../../site/assets/figures/wood/islets.mjs';
import { BEECH, BIRCH, distance, generations, lava, settled } from '../../site/assets/figures/wood/model.mjs';
import { VARIATIONS } from '../../site/assets/figures/wood/portfolio.mjs';
import { LEAPS } from '../../site/assets/figures/wood/savanna.mjs';
import { AGES } from '../../site/assets/figures/wood/sequence.mjs';
import { BEST } from '../../site/assets/figures/wood/soils.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { frames, means, shown, says } = quoted('13-comunita.md');
const percent = value => Math.round(100 * value);
/** The time at which a state first passes a value. */
const when = (name, params, state, value) =>
  frames(name, params).find(({ values }) => values.get(state) > value).t;

test('la colata di Themis, nella figura e nel banco', () => {
  const course = lava(200);
  const at = age => course.find(([year]) => Math.abs(year - age) < 1e-6);
  assert.deepEqual(AGES, [30, 90, 200]);
  // The soil that the spade finds: four millimetres, three centimetres, twelve.
  assert.deepEqual(
    AGES.map(age => rounded(at(age)[4], age < 60 ? 1 : 0)),
    [0.4, 3, 12],
  );
  const [trees, soil] = shown('colata');
  near(trees, at(200)[3], 1e-3);
  near(10 * soil, at(200)[4], 1e-2);
  assert.equal(percent(trees), 93);
  assert.equal(percent(shown('colata', { k: 0.5 })[0]), 66);
  assert.ok(shown('colata', { k: 0 })[0] < 0.001);
  near(when('colata', {}, 'A', 0.5), 145, 1);
  near(when('colata', { a: 0.05 }, 'A', 0.5), 145 - 50, 3);
  // The lichens are ahead for eighty years, the ferns for another sixty.
  const most = age => [1, 2, 3].reduce((best, k) => (at(age)[k] > at(age)[best] ? k : best), 1);
  assert.deepEqual([79, 82, 140, 146].map(most), [1, 2, 2, 3]);
  says('quattro millimetri', 'dopo 145 anni', 'il 93% dopo duecento', 'il 66%', 'mezzo secolo');
});
test('il bosco di Horn dimentica il proprio inizio', () => {
  assert.equal(percent(APART[8]), 4);
  assert.ok(LAST.every(([, , , beech]) => beech > 0.45 && beech < 0.55));
  const [one, other] = [BIRCH, BEECH].map(first => generations(first, 40).at(-1));
  assert.ok(distance(one, other) < 1e-6);
  near(
    one.reduce((sum, share) => sum + share, 0),
    1,
    1e-9,
  );
  const [, next] = generations(BIRCH, 1);
  assert.deepEqual([percent(next[BIRCH]), percent(next[2])], [0, 47]);
  assert.equal(percent(generations(BEECH, 1)[1][BEECH]), 80);
  says('quarantasette giovani su cento', 'ottanta erano faggi', 'quattro alberi su cento');
});
test('il vento decide le proporzioni, l’inizio no', () => {
  for (const f of [0, 0.5, 1]) assert.deepEqual(shown('sostituzione', { f }).map(percent), [11, 18, 71]);
  assert.deepEqual(shown('sostituzione', { d: 0.02 }).map(percent), [33, 33, 33]);
  assert.ok(shown('sostituzione', { d: 0 })[2] > 0.99);
  const [a, b, d] = [0.04, 0.02, 0.005];
  const ferns = d / (a + d);
  const shrubs = (a * ferns) / (b + d);
  [ferns, shrubs, 1 - ferns - shrubs].forEach((share, i) => near(shown('sostituzione')[i], share, 1e-3));
  assert.equal(Math.round(Math.log(2) / (b + d)), 28);
  says('l’11% di felci, il 18% di arbusti e il 71% di alberi');
});
test('il numero delle specie ritorna da entrambe le parti', () => {
  near(after(0, 20), balance(), 0.05);
  near(after(56, 20), balance(), 0.05);
  assert.ok(balance(0.4) < balance());
});
test('l’isola davanti alla costa', () => {
  const [species, fresh] = means('isolotto');
  assert.deepEqual([Math.round(species.mean), percent(fresh.mean)], [22, 63]);
  assert.equal(Math.round(means('isolotto', { i: 0.01 })[0].mean), 10);
  assert.equal(Math.round(means('isolotto', { e: 0.1 })[0].mean), 14);
  const [P, i, e] = [60, 0.03, 0.05];
  const rest = (P * i) / (i + e);
  assert.deepEqual(
    [rest, e * rest, 1 / (i + e), (P * i * e) / (i + e) ** 2].map(value => rounded(value, 1)),
    [22.5, 1.1, 12.5, 14.1],
  );
  says('la media è di 22 specie, e il 63%', 'le specie sono 10', 'sono 14');
});
test('l’area, la precedenza, la savana', () => {
  near(left(10), 2, 1e-9);
  near(left(0.1), 0.5, 1e-9);
  const ends = c => means('precedenza', { c }).map(({ mean }) => mean);
  assert.deepEqual(ends(0.2), [1, 8]);
  const [different, together] = ends(1);
  assert.equal(Math.round(different), 4);
  assert.ok(together > 2 && together < 3);
  assert.deepEqual([shown('incendi')[0], shown('incendi', { v: 0.5 })[0]].map(percent), [16, 79]);
  near(settled(1.5, 0.2), shown('incendi')[0], 1e-3);
  assert.deepEqual([rounded(LEAPS.down, 1), rounded(LEAPS.up, 1)], [1, 2.7]);
  says('in media quattro comunità diverse', 'si ferma al 16%', 'arriva al 79%', 'fino a un metro all’anno');
});
test('la varianza di una somma, e i suoli', () => {
  VARIATIONS.forEach((found, i) => near(found, 0.42 / 2 ** i, 0.03));
  assert.ok(BEST[0] > 4 && BEST[0] < 5);
});
test('i conti degli esercizi', () => {
  const [P, e] = [80, 0.06];
  const rest = i => (P * i) / (i + e);
  assert.deepEqual(
    [rest(0.04), rest(0.02), e * rest(0.04)].map(value => rounded(value, 1)),
    [32, 20, 1.9],
  );
  assert.equal(Math.round(rest(0.04) * (1 - e) ** 10), 17);
  assert.equal(Math.round(Math.log(0.5) / Math.log(1 - e)), 11);
  const deviation = (n, r) => 0.4 * Math.sqrt(1 / n + (1 - 1 / n) * r);
  assert.deepEqual(
    [deviation(16, 0), deviation(16, 0.25), deviation(1e9, 0.25)].map(value => rounded(value, 2)),
    [0.1, 0.22, 0.2],
  );
});
