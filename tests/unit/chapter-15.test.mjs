// The numbers quoted in chapter 15, «Regolatori a confronto».
import test from 'node:test';
import assert from 'node:assert/strict';
import { LOOKS, angles } from '../../site/assets/figures/helm/harbour.mjs';
import { GROUPS } from '../../site/assets/figures/helm/lights.mjs';
import {
  CHANCE,
  COPIES,
  HABITABLE,
  LOST,
  MATCHES,
  SPARSE,
  UNITS,
} from '../../site/assets/figures/helm/measured.mjs';
import { PUSHES, deviations } from '../../site/assets/figures/helm/traces.mjs';
import { chance } from '../../site/assets/figures/search/stability.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { feedbacks, follow } from '../../site/assets/system/worlds.mjs';
import { climb, detectors } from '../support/selection.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { shown, says } = quoted('15-regolatori.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);

test('tre regolatori e lo stesso disturbo', () => {
  assert.deepEqual(
    shown('tre_regolatori').map(value => rounded(value, 2)),
    [0.3, 0.3, 0.26],
  );
  const [small, large, contrary] = PUSHES.map(push => deviations(push).at(-1).slice(1));
  shown('tre_regolatori').forEach((value, i) => near(small[i], value, 0.01));
  assert.ok(large[0] > 6 && large[1] > large[0] && large[2] < 1.2);
  assert.ok(contrary[0] > -1.3 && contrary[1] > -1.5 && contrary[2] < -5);
  says('0,30, 0,30 e 0,26');
});
test('i tentativi: a caso, per copie, con pochi collegamenti', () => {
  const at = n => UNITS.indexOf(n);
  for (const [n, samples] of [
    [3, 3000],
    [5, 3000],
    [6, 4000],
  ])
    near(chance({ n, samples }) * CHANCE[at(n)], 1, 0.2, `${n}`);
  for (const [n, runs] of [
    [4, 300],
    [6, 120],
  ])
    near(climb(n, runs, generator(4)) / COPIES[at(n)], 1, 0.2, `${n}`);
  for (const [n, samples] of [
    [8, 1500],
    [24, 200],
  ])
    near(chance({ n, samples, joined: 1 / (n - 1) }), SPARSE[n], 0.08, `${n}`);
  assert.equal(Math.round(CHANCE[at(11)] / COPIES[at(11)]), 19);
  assert.ok(COPIES[at(8)] > CHANCE[at(8)] && COPIES[at(9)] < CHANCE[at(9)]);
  says('diciannove a uno', 'con dodici supera ottanta');
});
test('le tre condizioni, una per volta', () => {
  const cases = {
    all: {},
    still: { variety: false },
    blind: { meeting: false },
    barren: { copies: false },
  };
  const random = generator(11);
  for (const [name, taken] of Object.entries(cases)) {
    const runs = Array.from({ length: 25 }, () => detectors(taken, random));
    for (const k of [0, 5, 9, 10, 15, 20])
      near(runs.reduce((sum, run) => sum + run[k], 0) / 25, MATCHES[name][k], 0.6, `${name} ${k}`);
  }
  const heads = Math.SQRT2 / (1 + Math.SQRT2);
  assert.equal(rounded(heads, 3), 0.586);
  assert.equal(rounded(16 * heads, 1), MATCHES.barren.at(-1));
  assert.ok(shown('condizioni')[0] > 95);
  assert.equal(shown('condizioni', { v: 0 })[0], 0);
  assert.ok(shown('condizioni', { c: 0 })[0] < 1);
  near(shown('condizioni', { m: 0 })[0], 5, 0.3);
  says('fino al cinque per cento circa');
});
test('la griglia dei regolatori', () => {
  const rows = GROUPS.flat();
  assert.equal(rows.length, 10);
  assert.equal(rows.filter(([, ...states]) => states.every(state => state === 'own')).length, 2);
});
test('i pianeti secondo l’età', () => {
  const ages = Object.entries({ chance: [0, 10], mixed: [20, 15] });
  for (const [name, [strength, accidents]] of ages) {
    const random = generator(3);
    const many = 6000;
    const lives = Array.from(
      { length: many },
      () => follow(feedbacks(strength, random), { accidents, pull: 0 }, random).length,
    );
    const left = era => lives.filter(life => life > era * 4 - 0.1).length;
    HABITABLE[name].forEach((share, i) => near(left(10 * (i + 1)) / many, share, 0.03, `${name} ${i}`));
    for (const i of [0, 2, 5])
      near(
        1 - lives.filter(l => l > 12 * i + 12).length / lives.filter(l => l > 12 * i).length,
        LOST[name][i],
        0.05,
      );
  }
  assert.ok(shown('censimento')[0] < 2 && shown('censimento', { n: 300 })[0] > 3);
  assert.equal(rounded(187 / 475, 2), rounded(73 / 187, 2));
  assert.deepEqual([rounded(120 / 248, 2), rounded(73 / 120, 2)], [0.48, 0.61]);
  assert.equal(rounded(1000 / 1049, 2), 0.95);
  says('sette su cento');
});
test('il pilota', () => {
  const widest = (ahead, from) =>
    Math.max(
      ...angles(ahead)
        .filter(([t]) => t >= from)
        .map(([, angle]) => Math.abs(angle)),
    );
  const [blind, light, real] = LOOKS;
  assert.ok(widest(blind, 15) > 20 && widest(light, 15) > 5);
  assert.ok(angles(real).every(([, angle]) => angle > 0));
  near(shown('pilota', { a: 8 })[0], angles(real).at(-1)[1], 0.1);
});
