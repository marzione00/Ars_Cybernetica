// The race of species that adapt to one another, and the versions of a card: against their definitions, against the
// theory of the chapter and against the values that Kauffman read in his own simulations.
import test from 'node:test';
import assert from 'node:assert/strict';
import { height } from '../../site/assets/figures/chase/model.mjs';
import { race } from '../../site/assets/system/race.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { contiguous } from '../../site/assets/system/strings.mjs';
import { mostVersions, versions } from '../../site/assets/system/versions.mjs';

const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
const mean = list => list.reduce((sum, v) => sum + v, 0) / list.length;
const pair = (K, C, generations, seed) => race({ N: 24, links: [K, K], C }, generations, generator(seed));
const many = (times, make) => Array.from({ length: times }, (_, i) => make(i + 1));

test('chi cambia migliora sempre, e chi non cambia risente soltanto degli altri', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const { fitness, moves, stopped } = race({ N: 12, links: [2, 5, 0], C: 2 }, 400, generator(seed));
    assert.equal(fitness.length, 401);
    const changed = new Map(moves.map(({ t, species }) => [t, species]));
    for (let t = 1; t < fitness.length; t++) {
      const species = changed.get(t);
      if (species === undefined) assert.deepEqual(fitness[t], fitness[t - 1]);
      else assert.ok(fitness[t][species] > fitness[t - 1][species]);
    }
    for (const value of fitness.flat()) assert.ok(value >= 0 && value <= 1);
    if (stopped !== null) assert.ok(moves.every(({ t }) => t <= stopped));
  }
});
test('senza legami fra le specie ogni corsa si ferma, e ciascuna sale soltanto', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const { fitness, stopped } = race({ N: 12, links: [2, 2], C: 0 }, 2000, generator(seed));
    assert.notEqual(stopped, null);
    fitness.slice(1).forEach((now, t) => now.forEach((v, a) => assert.ok(v >= fitness[t][a])));
  }
  // With no links at all the summit is the mean of the greater of two random contributions: 2/3.
  const tops = many(200, seed => race({ N: 24, links: [0], C: 0 }, 400, generator(seed)).fitness.at(-1)[0]);
  near(mean(tops), 2 / 3, 0.01);
});
test('una combinazione a caso vale un mezzo in media', () => {
  near(mean(many(800, seed => pair(8, 8, 3, seed).fitness[0][0])), 0.5, 0.008);
});
test('l’adattamento di chi corre è quello del calcolo del capitolo', () => {
  const running = (K, C, species, generations) =>
    many(60, seed => race({ N: 24, links: new Array(species).fill(K), C }, generations, generator(seed)))
      .filter(({ stopped }) => stopped === null)
      .flatMap(({ fitness }) => fitness.slice(-Math.floor(generations / 3)).map(mean));
  for (const [K, C, species, generations] of [
    [2, 8, 2, 600],
    [8, 12, 2, 600],
    [16, 20, 2, 600],
    [10, 2, 8, 2000],
    [4, 4, 4, 1500],
  ])
    near(
      mean(running(K, C, species, generations)),
      0.5 + height(K, C, species),
      0.009,
      `K ${K}, C ${C}, ${species}`,
    );
});
test('le coppie che si fermano sono quelle contate da Kauffman, o poco meno', () => {
  // The Origins of Order, figure 6.4: how many of two hundred pairs reach an equilibrium within 250 generations.
  const book = [
    [2, 1, 67],
    [8, 1, 129],
    [16, 1, 172],
    [2, 8, 0],
    [8, 8, 6],
    [16, 8, 85],
    [16, 20, 12],
  ];
  for (const [K, C, count] of book) {
    const share = mean(many(400, seed => Number(pair(K, C, 250, seed).stopped !== null)));
    near(share, count / 200, 0.12, `K ${K}, C ${C}`);
  }
});
test('le versioni non si riconoscono fra loro, e un’altra non è possibile', () => {
  const random = generator(5);
  for (let i = 0; i < 60; i++) {
    const [length, r] = [10, 3 + random.below(4)];
    const free = random.below(2 ** length);
    const list = versions(free, length, r, random);
    assert.ok(list.length >= 1 && list.length <= mostVersions(free, length, r));
    for (const a of list) {
      assert.equal(a & ~free, list[0] & ~free);
      for (const b of list) assert.ok(a === b || !contiguous(a, b, length, r));
    }
    for (let value = 0; value < 2 ** length; value++) {
      if (value & ~free) continue;
      const card = (list[0] & ~free) | value;
      assert.ok(list.some(one => contiguous(one, card, length, r)));
    }
  }
});
test('quando ogni posizione è libera le versioni sono due alla r, in qualunque ordine', () => {
  for (const [length, r] of [
    [8, 4],
    [12, 5],
    [10, 7],
    [9, 9],
  ])
    for (let seed = 1; seed <= 15; seed++)
      assert.equal(versions(2 ** length - 1, length, r, generator(seed)).length, 2 ** r);
});
