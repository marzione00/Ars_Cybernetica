// The numbers quoted in chapter 10, «La vita in comune».
import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDS } from '../../site/assets/figures/symbiosis/hypercycle.mjs';
import { HIGH, Leaf, MESSAGES, WIDE, longest } from '../../site/assets/figures/symbiosis/messages.mjs';
import {
  BORDER,
  EDGE,
  SLIP,
  best,
  gain,
  jar,
  lost,
  profit,
} from '../../site/assets/figures/symbiosis/model.mjs';
import { ENDED, ENTERED, FORMED, STIRRED, film } from '../../site/assets/figures/symbiosis/spirals.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { shown, says } = quoted('10-simbiosi.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);

test('le amebe di Jeon', () => {
  assert.deepEqual([EDGE, SLIP], [0.06, 1e-5]);
  near(shown('ameba')[0], 96.4, 0.1);
  near(shown('ameba', { T: 80 })[0], 1.97, 0.05);
  near(lost(200) * 100, shown('ameba')[0], 0.3, 'figura e banco');
  says('la cura uccide il 96% delle amebe', 'ne uccide il 2%');
});
test('la pressione di un inquilino', () => {
  const mild = shown('mitezza');
  assert.ok(mild[0] > 99);
  near(mild[1], 0.3, 0.01);
  near(shown('mitezza', { v: 0.6 })[1], -0.3, 0.01);
  assert.ok(shown('mitezza', { v: 0.68 })[0] < 50 && shown('mitezza', { v: 0.72 })[0] > 50);
  assert.equal(rounded(BORDER, 2), 0.67);
  near(profit(BORDER), 0, 1e-12);
  for (const v of [0.5, 0.7, 0.9])
    for (const a of [0.05, 0.3, 0.6, 1]) assert.ok(gain(a, v) <= gain(best(v), v) + 1e-12);
  assert.equal(rounded(best(0.8), 2), 0.25);
  says('chi ospita guadagna 0,3', 'Il passaggio avviene intorno a sette');
});
test('la lunghezza di un messaggio', () => {
  assert.equal(rounded(longest(100, 3), 0), 110);
  assert.equal(rounded(longest(100, 100), 0), 461);
  assert.equal(rounded(longest(50, 4), 0), 69);
  assert.equal(Math.ceil(300 / longest(50, 4)), 5);
  assert.equal(rounded(300 / Math.log(4), 0), 216);
  says('le lettere sarebbero 460', 'circa uno ogni 216 lettere');
});
test('un anello di messaggi', () => {
  const [left, parasite] = shown('iperciclo');
  assert.equal(left, 3);
  assert.ok(parasite < 0.01);
  assert.equal(shown('iperciclo', { k: 0 })[0], 1);
  const [remain, taken] = shown('iperciclo', { h: 1.5 });
  assert.equal(remain, 2);
  near(taken, 94, 1);
  near(ENDS[2][3] * 100, taken, 0.5, 'figura e banco');
  assert.ok(ENDS[1].slice(0, 3).every(share => share > 0.25) && ENDS[0][0] > 0.98);
  says('Il terzo messaggio scompare, il secondo e il primo si riducono a pochi centesimi');
});
test('venti fogli di messaggi', () => {
  const whole = leaf =>
    leaf
      .count()
      .slice(1, 1 + MESSAGES)
      .filter(count => count > 0.01 * WIDE * HIGH).length;
  let [kept, freed, most, broken] = [0, 0, 0, 0];
  for (let seed = 1; seed <= 20; seed++) {
    const leaf = new Leaf(seed);
    for (let i = 0; i < 500; i++) leaf.step();
    leaf.invade();
    for (let i = 0; i < 600; i++) leaf.step();
    const parasites = leaf.count().at(-1);
    kept += whole(leaf) === MESSAGES;
    freed += parasites === 0;
    most = Math.max(most, parasites);
    for (let i = 0; i < 200; i++) leaf.step(true);
    broken += whole(leaf) < 3;
  }
  assert.deepEqual([kept, freed, broken], [20, 13, 20]);
  assert.equal(rounded(most / WIDE / HIGH, 1), 0.2);
  assert.equal(WIDE * HIGH, 9600);
  says(
    'In venti fogli cominciati a caso',
    'in tredici il parassita non esisteva più',
    'un foglio di 9.600 posti',
  );
});
test('i momenti della figura del foglio', () => {
  const at = film();
  const parasites = moment => at(moment).filter(one => one > MESSAGES).length;
  assert.equal(parasites(FORMED), 0);
  assert.ok(parasites(ENTERED) > 150);
  assert.equal(parasites(ENDED), 0);
  const stirred = film({ stirred: true })(STIRRED).filter(Boolean);
  const most = Math.max(...[1, 2, 3, 4, 5, 6].map(one => stirred.filter(who => who === one).length));
  assert.ok(most > 0.98 * stirred.length);
});
test('un vaso sigillato', () => {
  const [used, plants] = shown('vaso');
  near(used, 5.34, 0.05);
  assert.ok(plants > 0.1);
  const [alone, dead] = shown('vaso', { m: 0 });
  near(alone, 1, 0.02);
  assert.ok(dead < 0.001);
  near(jar().at(-1).turned, used, 0.05, 'figura e banco');
  assert.equal(100 / 0.1, 1000);
  assert.equal(rounded(870 / 100, 0), 9);
  says('più di cinque volte per una pianta', 'mille volte prima di uscire');
});
