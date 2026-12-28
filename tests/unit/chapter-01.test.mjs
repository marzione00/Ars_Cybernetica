// The numbers quoted in chapter 1, «Correggere dopo l’errore».
import test from 'node:test';
import assert from 'node:assert/strict';
import { MOMENTS } from '../../site/assets/figures/feedback/balls.mjs';
import { COURSE as BACTERIUM } from '../../site/assets/figures/feedback/bacterium.mjs';
import { RUNS } from '../../site/assets/figures/feedback/hunting.mjs';
import { WANTED, course, offset, strongest } from '../../site/assets/figures/feedback/model.mjs';
import { CAREFUL, HEEDLESS, when } from '../../site/assets/figures/feedback/stop.mjs';
import { COURSE as TANK } from '../../site/assets/figures/feedback/tank.mjs';
import { after, balance } from '../../site/assets/figures/feedback/islets.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { frames, shown, says } = quoted('01-retroazione.md');
const speeds = (name, params, state = 'v') =>
  frames(name, params).map(({ t, values }) => ({ t, x: values.get(state) }));

test('lo scarto che rimane', () => {
  assert.deepEqual(
    [0, 25, 50, 100, 200].map(K => rounded(offset(K), 2)),
    [3, 0.6, 0.33, 0.18, 0.09],
  );
  for (const K of [0, 25, 50, 100, 200]) {
    near(shown('vento', { K })[1], offset(K), 0.001);
    near(shown('forza', { K })[0], offset(K), 1e-9);
  }
  assert.equal(rounded(MOMENTS[2].speed, 1), 15.4);
  // Before it settles the speed goes below its final value, and with a strength of 100 above it too.
  const strong = speeds('vento', { K: 100 }).filter(({ t }) => t > 15);
  assert.ok(Math.max(...strong.map(({ x }) => x)) > 16 - offset(100) + 0.01);
  says('si ferma a 15,4', 'da 0,6 a 0,33 giri', 'da 0,18 a 0,09', 'scesa a tredici');
});
test('la seconda ruota annulla lo scarto e misura il vento', () => {
  const [speed, added] = shown('seconda_ruota');
  near(speed, WANTED, 1e-6);
  near(added, 18.75, 1e-6);
  assert.ok(
    speeds('seconda_ruota')
      .filter(({ t }) => t > 45)
      .every(({ x }) => Math.abs(x - 16) < 0.01),
  );
  near(TANK.at(-1).w, 18.5, 0.06);
  says('18,75 parti', 'poco più di mezz’ora');
});
test('la caccia e il suo confine', () => {
  assert.deepEqual(
    [strongest(25), strongest(0)].map(v => rounded(v, 1)),
    [21.9, 4.4],
  );
  const spread = (params, from, to) => {
    const list = speeds('seconda_ruota', params)
      .filter(({ t }) => t >= from && t <= to)
      .map(({ x }) => x);
    return [Math.min(...list), Math.max(...list)];
  };
  const [low, high] = spread({ q: 25 }, 100, 120);
  assert.ok(low < 8 && low > 7 && high > 25 && high < 26);
  const width = (params, from, to) => spread(params, from, to).reduce((a, b) => b - a);
  assert.ok(width({ q: 21 }, 90, 120) < width({ q: 21 }, 40, 70));
  assert.ok(width({ q: 23 }, 90, 120) > width({ q: 23 }, 40, 70));
  assert.ok(width({ K: 0, q: 4 }, 80, 120) < width({ K: 0, q: 4 }, 20, 60));
  assert.ok(width({ K: 0, q: 5 }, 80, 120) > width({ K: 0, q: 5 }, 20, 60));
  assert.equal(Math.round((2 * Math.PI) / Math.sqrt(5 / 10)), 9);
  assert.equal(RUNS.length, 3);
  says('fra meno di otto giri e più di venticinque', 'circa nove minuti', '\\approx 21{,}9');
});
test('la burrasca', () => {
  assert.ok((16 + 5) / 0.16 > 130);
  near(0.16 * 120 - 5, 14.2, 1e-9);
  const speed = speeds('burrasca');
  near(Math.max(...speed.map(({ x }) => x)), 19.2, 0.05);
  const above = speed.filter(({ x }) => x > 17).map(({ t }) => t);
  near(above.at(-1) - 70, 41, 1);
  const asked = speeds('burrasca', {}, 'w').find(({ t }) => t >= 70).x;
  assert.ok(asked > 500 && asked < 560);
  assert.ok(Math.max(...speeds('burrasca', { f: 1 }).map(({ x }) => x)) < 16.5);
  const both = [0, 1].map(f => speeds('burrasca', { M: 140, f }).map(({ x }) => x));
  near(Math.max(...both[0]), Math.max(...both[1]), 0.001);
  near(when(HEEDLESS, 69).v, 14.2, 0.01);
  near(when(HEEDLESS, 69).w, 526, 1);
  assert.ok(HEEDLESS.findLast(({ v }) => v > 16.1).t > 110);
  assert.ok(when(CAREFUL, 82).v < 16.1);
});
test('il ritorno esatto del batterio', () => {
  for (const L of [0, 0.8, 2]) near(shown('batterio', { L })[0], 1, 0.001);
  near(shown('batterio', { r: 0.2, b: 0.8 })[0], 0.25, 0.001);
  near(BACTERIUM.at(-1).a, 1, 0.01);
});
test('gli esercizi a mano', () => {
  assert.equal(6 / 12, 0.5);
  assert.deepEqual([rounded(6 / 23, 2), rounded(30 - 6 / 23, 2)], [0.26, 29.74]);
  const limit = (T, lag, gain) => ((T + lag) * (1 + gain)) / (T * lag * 0.2);
  assert.deepEqual(
    [limit(8, 4, 4), limit(8, 2, 4), limit(8, 4, 8)].map(v => rounded(v, 1)),
    [9.4, 15.6, 16.9],
  );
  // The same condition gives the limit of the engine of the chapter.
  near(((5 + 2) * (1 + 4)) / (5 * 2 * 0.16), strongest(25), 1e-9);
  assert.ok(course({ K: 25, q: 22 }, 300).at(-1).t === 300);
});
test('un lago resiste al fiume secondo la forma del varco', () => {
  const level = (q, n) => shown('lago', { q, n })[0];
  assert.deepEqual(
    [level(2, 1.5), level(2, 2.5), level(10, 1.5), level(10, 2.5)].map(v => rounded(v, 2)),
    [1.59, 1.32, 4.64, 2.51],
  );
  near(level(5, 1.5), shown('lago')[1], 1e-3);
  says('del 59%', 'del 32%', 'a 4,6 volte', 'e a 2,5');
});
test('il numero delle specie ritorna da entrambe le parti', () => {
  near(after(0, 20), balance(), 0.05);
  near(after(56, 20), balance(), 0.05);
  assert.ok(balance(0.4) < balance());
});
test('le mosche oscillano finché il cibo manca soltanto alle larve', () => {
  const flies = params => speeds('mosche', params, 'A').filter(({ t }) => t > 200);
  const list = flies({});
  const counts = list.map(({ x }) => x);
  near(Math.min(...counts), 1.5, 0.06);
  near(Math.max(...counts), 4, 0.06);
  const peaks = list.filter(
    ({ x }, i) => i && i < list.length - 1 && x > counts[i - 1] && x >= counts[i + 1],
  );
  near((peaks.at(-1).t - peaks[0].t) / (peaks.length - 1), 35, 1.5);
  const calm = flies({ m: 0.5 }).map(({ x }) => x);
  assert.ok(Math.max(...calm) - Math.min(...calm) < 0.01);
  near(1 / Math.E, 0.37, 0.003);
  near(Math.PI / 2, 1.57, 0.001);
  says('fra 1,5 e 4 migliaia', 'ogni cinque settimane', 'a 0,5 il numero si ferma');
});
