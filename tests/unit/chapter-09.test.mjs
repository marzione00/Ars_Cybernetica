// The numbers quoted in chapter 9, «Correre per restare fermi».
import test from 'node:test';
import assert from 'node:assert/strict';
import { HEIGHTS as GROUND } from '../../site/assets/figures/chase/ground.mjs';
import { TOUCHED } from '../../site/assets/figures/chase/links.mjs';
import { BOOK, HEIGHTS, RUNNING } from '../../site/assets/figures/chase/measured.mjs';
import { HARMFUL, chase, height, passing, turn, versionsOf } from '../../site/assets/figures/chase/model.mjs';
import { DAYS } from '../../site/assets/figures/chase/orbit.mjs';
import { INFECTED } from '../../site/assets/figures/chase/pond.mjs';
import { CARDS, FIFTH } from '../../site/assets/figures/chase/rewritten.mjs';
import { RACES } from '../../site/assets/figures/chase/runs.mjs';
import { END, GENERA, LIFE, left } from '../../site/assets/figures/chase/survival.mjs';
import { climb } from '../../site/assets/figures/chase/terrain.mjs';
import { MARKS } from '../../site/assets/figures/chase/windows.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { race } from '../../site/assets/system/race.mjs';
import { contiguous, matchProbability } from '../../site/assets/system/strings.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { shown, means, says } = quoted('09-coevoluzione.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
const mean = list => list.reduce((sum, v) => sum + v, 0) / list.length;

test('la curva dei mammiferi', () => {
  // Newman and Palmer (1999): 1585 genera, with a time constant of 4.41 ± 0.08 million years.
  assert.deepEqual([GENERA, LIFE], [1585, 4.41]);
  near(left(3), GENERA / 2, 0.02 * GENERA);
  near(left(6), GENERA / 4, 0.02 * GENERA);
  assert.ok(left(END) > 1);
  assert.deepEqual(INFECTED, [0.55, 0.65, 0.57]);
  says('1.585 generi', 'il 65% degli ospiti', 'il 55%', 'il 57%', '99,8%');
});
test('le versioni della scheda', () => {
  assert.deepEqual(
    [6, 7, 8, 9, 10].map(r => shown('versioni', { r })[0]),
    [1, 2, 4, 8, 16],
  );
  assert.deepEqual(
    MARKS.map(marks => versionsOf(marks)),
    [256, 32, 4],
  );
  assert.deepEqual(
    MARKS.slice(1).map(marks => [...marks].filter(mark => mark === '1').length),
    [10, 10],
  );
  assert.equal(CARDS.length, 4);
  for (const a of CARDS) for (const b of CARDS) assert.ok(a === b || !contiguous(a, b, 16, 8));
  assert.ok(!CARDS.includes(FIFTH.card) && contiguous(FIFTH.card, CARDS[FIFTH.by], 16, 8));
  // Two holes moved by one position, one on each side of the harmful part, are enough to escape a memory.
  const moved = 0b0011000000110000;
  assert.equal(moved & ~parseInt(HARMFUL, 2), 0);
  assert.ok(!contiguous(CARDS[0], CARDS[0] ^ moved, 16, 8));
  assert.equal(rounded(1 / matchProbability(16, 6)), 11);
  says('sono quattro', '1.024 scritture', 'salirebbero a trentadue', 'diventano sedici', 'su undici');
});
test('l’inseguimento', () => {
  assert.equal(rounded(DAYS), 140);
  const course = chase();
  const round = course.filter(({ t }) => t <= turn(course));
  const share = round.map(({ h, p }) => passing(h, p));
  near(mean(share), 0.5, 1e-4);
  near(Math.min(...share), 0.4, 0.001);
  near(Math.max(...share), 0.6, 0.001);
  for (const params of [{}, { a: 0.2 }, { b: 0.2 }]) near(shown('inseguimento', params)[0], 0.5, 0.004);
  assert.equal(rounded((4 * Math.PI) / 0.1), 126);
  near(turn(chase({ a: 0.1, b: 0.1, h: 0.52, p: 0.5 })), 126, 0.5);
  // The offices of a quarter of a turn before are deceived more often than those of a quarter after.
  const small = chase({ a: 0.1, b: 0.1, h: 0.6, p: 0.5 });
  const quarter = Math.round(turn(small) / 4 / 0.05);
  const against = shift =>
    mean(small.slice(quarter, 5 * quarter).map(({ p }, i) => passing(small[i + quarter + shift].h, p)));
  assert.ok(against(-quarter) > 0.5 && against(quarter) < 0.5);
  near(against(0), 0.5, 1e-3);
  assert.equal(passing(0.8, 1), 0.8);
  says('dura 140 giorni', '40% e il 60%', '126 giorni');
});
test('i paesaggi della figura', () => {
  assert.ok(climb([4, 4], 0).length > 1);
  assert.ok(GROUND[2] < GROUND[1] && GROUND[4] < GROUND[3]);
  near(GROUND[5], GROUND[1], 0.04);
  assert.deepEqual(TOUCHED, [0, 3]);
});
test('due specie, secondo quanto ciascuna pesa sull’altra', () => {
  const [weak, middle, strong] = [1, 8, 20].map(C => means('coppia', { C }, 400).map(one => one.mean));
  assert.ok(weak[2] > 0.5 && middle[2] < 0.05 && strong[2] < 0.01);
  near((weak[0] + weak[1]) / 2, 0.685, 0.005);
  assert.deepEqual(
    [middle, strong].map(([a, b]) => rounded((a + b) / 2, 2)),
    [0.6, 0.54],
  );
  assert.deepEqual(
    RACES.map(({ stopped }) => stopped !== null),
    [true, false, false],
  );
  says('si avvicina a 0,69', 'la media è 0,60', 'scende a 0,54');
});
test('la formula, le simulazioni e i valori di Kauffman', () => {
  const rough = (K, C) => 0.5 + (Math.sqrt(2 / Math.PI) * Math.sqrt((K + 1) / 6)) / C;
  assert.equal(rounded(Math.sqrt(2 / Math.PI / 6), 2), 0.33);
  assert.deepEqual([rounded(rough(2, 20), 3), rounded(rough(8, 20), 3)], [0.528, 0.549]);
  assert.deepEqual(
    [4, 8, 16].map(S => rounded(0.5 + height(10, 2, S), 3)),
    [0.62, 0.562, 0.532],
  );
  for (const [K, list] of Object.entries(HEIGHTS))
    for (const [C, value] of list) if (C >= 8) near(value, 0.5 + height(Number(K), C), 0.006, `${K} ${C}`);
  const at = (table, K, C) => table[K].find(one => one[0] === C)[1];
  const excess = [2, 8, 16].flatMap(K => [8, 20].map(C => at(BOOK, K, C) - at(HEIGHTS, K, C)));
  near(mean(excess), 0.02, 0.003);
  says('si ottiene 0,528', 'dà 0,522', '0,549 e 0,539', '$F = 0{,}620$', 'di circa due centesimi');
});
test('le tabelle delle figure si ottengono di nuovo', () => {
  const run = (K, C, generations, seed) => race({ N: 24, links: [K, K], C }, generations, generator(seed));
  for (const [K, C] of [
    [2, 20],
    [8, 8],
    [16, 12],
  ]) {
    const list = [];
    for (let seed = 1; seed <= 1000; seed++) {
      const { fitness, stopped } = run(K, C, 250, seed);
      if (stopped === null) list.push(mean(fitness.slice(-83).flat()));
    }
    assert.equal(rounded(mean(list), 3), HEIGHTS[K].find(one => one[0] === C)[1], `${K} ${C}`);
  }
  for (const [K, C] of [
    [16, 1],
    [16, 8],
  ]) {
    const last = Array.from({ length: 1000 }, (_, i) => run(K, C, 1000, i + 1).stopped ?? Infinity);
    const share = Array.from({ length: 11 }, (_, i) => last.filter(t => t > 100 * i).length / 1000);
    assert.deepEqual(share, RUNNING[C][K], `${K} ${C}`);
  }
});
test('specie diverse, e più di due', () => {
  const [uneven, even] = [{}, { H: 2 }].map(params => means('disuguali', params, 1000).map(one => one.mean));
  assert.deepEqual(
    uneven.map(v => rounded(v, 3)),
    [0.53, 0.541],
  );
  assert.deepEqual(
    even.map(v => rounded(v, 3)),
    [0.522, 0.522],
  );
  assert.deepEqual(
    [2, 4, 8].map(s => rounded(means('folla', { s }, 30)[0].mean, 2)),
    [0.62, 0.56, 0.53],
  );
  says('è 0,522', 'sale a 0,541', 'fino a 0,530', 'adattamento medio è 0,62');
});
test('gli esercizi a mano e le proporzioni', () => {
  const long = '11111110000111111111';
  assert.deepEqual(
    [6, 10, 4].map(r => versionsOf(long, r)),
    [4, 64, 1],
  );
  near(matchProbability(20, 4), 0.48, 0.005);
  const x = (0.33 * Math.sqrt(6)) / 12;
  assert.deepEqual(
    [rounded(0.5 + x, 3), rounded(0.5 * x, 3), rounded(0.5 + x / 2, 3)],
    [0.567, 0.034, 0.534],
  );
  // Ten thousand files at 450,000 a day.
  assert.equal(rounded((10000 / 450000) * 24 * 60), 32);
  says('circa 0,567', '\\approx 0{,}034', 'circa 0,534');
});
