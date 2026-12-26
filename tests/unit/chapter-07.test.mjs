// The numbers quoted in chapter 7, «La difesa che ferisce».
import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from '../../site/assets/figures/excess/brake.mjs';
import { MINUTES, reached } from '../../site/assets/figures/excess/minutes.mjs';
import {
  BEST,
  CURE,
  PREVENT,
  SLOWEST,
  alarms,
  byDefect,
  byWaiting,
  cleaned,
  height,
  kindled,
  levels,
  longest,
  spread,
  stops,
} from '../../site/assets/figures/excess/model.mjs';
import { trust } from '../../site/assets/figures/excess/rarity.mjs';
import { BALANCE } from '../../site/assets/figures/memory/measured.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { run } from '../../site/assets/system/run.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { frames, shown, means, says } = quoted('07-autoimmunita.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
const at = (list, t) => list.find(one => one.t >= t - 1e-9);

test('il costo dell’errore e quello della scheda ostile', () => {
  const [stopped, lost] = shown('innesco');
  assert.deepEqual([rounded(stopped), rounded(lost)], [52, 528]);
  // Chapter 5: thirteen machines on average with the alarm, each one found within four days on average.
  const { means: before } = quoted('05-contagio.md');
  const struck = before('allarme')[0].mean * 400;
  assert.equal(rounded(struck), 13);
  assert.equal(rounded(struck) * 4, 52);
  const [mistakes, share] = BALANCE.mindful[2];
  const found = 0.3 * share;
  const p = found / (found + mistakes);
  assert.deepEqual([rounded(found, 3), mistakes, rounded(p, 2)], [0.213, 0.37, 0.37]);
  assert.equal(rounded((1 - p) / p, 1), 1.7);
  says('perdite', '528', '0{,}213 / 0{,}583');
});
test('gli allarmi fondati di Axelsson', () => {
  assert.deepEqual(
    [1e-5, 1e-3].map(rate => rounded(trust(rate), 2)),
    [0.67, 0.02],
  );
  assert.equal(rounded(trust(1e-5, 0.7), 2), 0.58);
});
test('la squadra: le due soglie e gli equilibri', () => {
  assert.equal(PREVENT, 10);
  near(CURE, 30.25, 1e-9);
  assert.deepEqual(levels(20).map(Math.round), [52, 308]);
  assert.deepEqual(levels(31), []);
  for (const p of [12, 20, 30]) for (const x of levels(p)) near(spread(x), cleaned(x, p), 1e-9, String(p));
  assert.equal(rounded(shown('risposta')[0]), 308);
  assert.ok(shown('risposta', { n: 50 })[0] < 0.5);
  assert.ok(shown('risposta', { p: 9, n: 1 })[0] > 300 && shown('risposta', { p: 11, n: 1 })[0] < 0.5);
  assert.equal(rounded(levels(30)[1]), 200);
  // The landscape goes down as the state moves: its slope is the rate with the sign changed.
  for (const x of [20, 100, 250, 380])
    near((height(x + 0.01, 25) - height(x - 0.01, 25)) / 0.02, cleaned(x, 25) - spread(x), 1e-4);
  says('$p > 30{,}25$', 'sale a 308', 'si trova a 52');
});
test('la strada del ritorno', () => {
  const list = frames('andata').map(({ t, values }) => ({ t, p: values.get('p'), x: values.get('x') }));
  const there = at(list, 200);
  const back = at(list, 600);
  near(there.p, 20, 0.01);
  near(back.p, 20, 0.01);
  assert.equal(rounded(there.x), 313);
  assert.ok(back.x < 1);
  const down = list.findIndex(({ x }) => x < 20);
  const up = list.findIndex(({ x }, i) => i > down && x > 200);
  assert.deepEqual([rounded(list[down].p), rounded(list[up].p)], [37, 6]);
  says('313 all’andata', 'avviene a trentasette');
});
test('gli allarmi che si alimentano da soli', () => {
  assert.deepEqual(
    kindled(1).map(v => rounded(v, 1)),
    [7.6, 52.4],
  );
  for (const y of kindled(1)) near(alarms(y), y, 1e-9);
  assert.equal(rounded(SLOWEST * 24), 16);
  assert.deepEqual(kindled(SLOWEST - 0.01), []);
  assert.ok(shown('innesco', { h: 7 })[0] < 1 && shown('innesco', { h: 8 })[0] > 20);
  assert.ok(at(stops({ first: 24 }), 7).y > 51);
  assert.ok(at(stops({ first: 52.4, T: 0.5 }), 5).y < 1);
  near(longest(3), 4.4, 0.1);
  assert.ok(longest(20) * 24 < 10 && longest(20) * 24 > 9);
  // Below the maximum of y − a y² / (1 + y²) a constant push never kindles the alarms.
  let most = 0;
  for (let y = 0; y < 20; y += 0.001) most = Math.max(most, y - alarms(y));
  assert.equal(rounded(most, 1), 1.7);
  assert.equal(longest(1.7), Infinity);
  says('si trova a 7,6', 'meno di sedici ore', 'Al di sotto di 1,7');
});
test('il freno', () => {
  const last = params => shown('freno', params)[0];
  assert.deepEqual(
    [last({ g: 0 }), last({ g: 0.02 }), last({ g: 0, s: 40 }), last({ s: 40 })].map(v => rounded(v)),
    [52, 24, 98, 35],
  );
  const list = frames('freno').map(({ t, values }) => ({ t, y: values.get('y') }));
  const top = list.reduce((a, b) => (b.y > a.y ? b : a));
  assert.ok(top.t > 1 && top.t < 2 && Math.floor(top.y) === 33, `${top.t} ${top.y}`);
  assert.ok(at(list, 14).y < 1);
  let [strength, place] = [0, 0];
  for (let y = 1; y < 100; y += 0.01) {
    const value = 60 / (400 + y ** 2) - 1 / y;
    if (value > strength) [strength, place] = [value, y];
  }
  assert.deepEqual([rounded(strength, 3), rounded(place, 1)], [0.029, 14.7]);
  // The figure uses a simpler method of calculation: it must tell the same story.
  assert.deepEqual(
    COURSES.map(({ list: course }) => rounded(course.at(-1).y)),
    [52, 24, 0],
  );
  says('salgono a 33', 'si trova a 0,029', '98 macchine');
});
test('la distribuzione a gruppi', () => {
  assert.equal(MINUTES, 5 * 60 + 27 - (4 * 60 + 9));
  assert.deepEqual(
    [1, 6, 24, 168].map(hours => rounded(100 * reached(hours), 1)),
    [100, 21.7, 5.4, 0.8],
  );
  near(BEST, 5, 1e-9);
  const total = W => shown('scaglioni', { W })[2];
  assert.deepEqual(
    [1, 5, 20].map(W => rounded(total(W), 1)),
    [2.1, 0.8, 1.7],
  );
  for (const W of [1, 5, 20]) near(total(W), byDefect(W) + byWaiting(W), 1e-9);
  assert.equal(rounded(total(10) / total(5), 2), 1.25);
  assert.equal(rounded(total(2.5) / total(5), 2), 1.25);
  assert.equal(rounded(Math.sqrt((2 * 0.02 * 0.25) / 0.04), 1), 0.5);
  says('2,1 macchine', 'è di 1,7', 'con 0,8 macchine', 'di un quarto soltanto');
});
test('gli esercizi a mano', () => {
  const roots = [-1, 1].map(sign => (30 * (0.9 + sign * Math.sqrt(0.41))) / 0.2);
  assert.deepEqual(roots.map(Math.round), [39, 231]);
  assert.equal(rounded(3.025 * 6, 1), 18.2);
  const last = first => {
    const text = `state y = ${first}; y' = 48 * y^2 / (144 + y^2) - y; run 60; show y;`;
    return run(compile(text)).shown[0].value;
  };
  assert.ok(last(3) < 0.1);
  assert.equal(rounded(last(4), 1), 44.8);
  assert.equal(means('risposta')[0].least, means('risposta')[0].most);
});
