// The numbers quoted in chapter 13, «I cicli della Terra».
import test from 'node:test';
import assert from 'node:assert/strict';
import { PLANTS, STRONG, consumed, help, meetings } from '../../site/assets/figures/cycles/hump.mjs';
import {
  DOUBLING,
  LEFT,
  NOW,
  PER_FOLD,
  SLOWNESS,
  balance,
  degrees,
  dimmed,
  settled,
  sun,
  weathering,
} from '../../site/assets/figures/cycles/model.mjs';
import { COST, NEEDED, settle } from '../../site/assets/figures/cycles/nitrogen.mjs';
import { COURSE } from '../../site/assets/figures/cycles/slow.mjs';
import { COURSE as SALT, LIMIT, REFILL, spread } from '../../site/assets/figures/cycles/salt.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { shown, says } = quoted('13-cicli.md');

test('lo scarto che il termostato lascia', () => {
  assert.deepEqual([rounded(LEFT, 3), rounded(PER_FOLD, 2)], [0.487, 7.03]);
  assert.equal(rounded(DOUBLING / Math.LN2, 2), 4.33);
  assert.equal(rounded(DOUBLING / Math.LN2 / 13.7, 3), 0.316);
  near(shown('rocce')[0], 15, 0.05);
  near(shown('rocce', { c: 0.5 })[0], 15, 0.05);
  assert.equal(rounded(shown('rocce', { V: 2 })[0], 1), 19.9);
  assert.equal(rounded(shown('rocce', { F: 10 })[0], 1), 19.9);
  for (const what of [{ volcanoes: 3 }, { star: -8 }, { life: 0.2, star: 4 }])
    near(weathering(settled(what), balance(what), what.life), what.volcanoes ?? 1, 1e-9);
  says('0{,}487 \\, F + 7{,}03 \\, \\ln V', 'vale 0,487 per');
});
test('il Sole debole e la lentezza', () => {
  near(1 - sun(4), 0.26, 0.005);
  assert.ok(NOW + dimmed(sun(4)) < -3 && NOW + dimmed(sun(3)) > 0);
  near(settled({ star: dimmed(sun(4)) }), 6, 0.2);
  near(balance({ star: dimmed(sun(4)) }), 9, 0.4);
  assert.equal(COURSE[0][1], degrees(2));
  near(COURSE.find(([, warmth]) => warmth < 16.5)[0], 0.7, 0.05);
  assert.ok(COURSE.at(-1)[1] < 15.1);
  assert.equal(rounded(SLOWNESS * Math.LN2, 2), 0.45);
});
test('l’azione dei viventi', () => {
  assert.deepEqual(
    [0.1, 0.01].map(life => rounded(settled({ life }) - NOW)),
    [16, 32],
  );
  near(shown('muschi')[0], settled({ life: 0.1 }), 0.1);
  near(shown('muschi', { B: 1 })[2], 16.2, 0.1);
  const slope = life => settled({ star: 5, life }) - settled({ life });
  near(slope(0.01), slope(1), 1e-9);
});
test('il termostato con due posizioni', () => {
  const all = meetings(STRONG);
  assert.deepEqual(
    all.map(({ stable }) => stable),
    [true, false, true],
  );
  assert.deepEqual([rounded(all[0].warmth), rounded(all[2].warmth)], [27, 43]);
  near(shown('piante')[0], all[0].warmth, 0.05);
  near(shown('piante', { a: 50 })[0], all[2].warmth, 0.05);
  assert.equal(meetings(1).length, 1);
  assert.equal(rounded(help(NOW), 2), 8.64);
  near(consumed(NOW), 1, 1e-9);
  assert.deepEqual(PLANTS, { best: 22, reach: 18 });
  says('ha ventisette gradi', 'ne ha quarantatré');
});
test('l’azoto del mare', () => {
  assert.deepEqual(
    [0, 0.2, 0.4].map(cost => rounded(NEEDED * (1 - cost), 1)),
    [16, 12.8, 9.6],
  );
  const [few, many] = [0.02, 0.2].map(d => shown('mare', { d }));
  assert.ok(Math.abs(few[0] - many[0]) < 0.6);
  near(many[1] / few[1], 10, 0.5);
  near(settle(0.2).ratio, NEEDED * (1 - COST), 0.1);
  near(shown('mare', { c: 0.4 })[0], 9.6, 0.2);
});
test('gli esercizi a mano', () => {
  assert.equal(rounded(settled({ volcanoes: 0.5 }), 1), 10.1);
  assert.equal(rounded(settled({ star: 10 }), 1), 19.9);
  near(Math.exp((-LEFT * 10) / PER_FOLD), 0.5, 0.001);
});
test('il sale del mare con golfi che si chiudono a caso', () => {
  const typical = g => Math.sqrt(g / (2 * REFILL - g));
  for (const every of [20, 40]) near(spread({ every }), typical(every), 0.02);
  assert.equal(rounded(typical(20), 2), 0.38);
  assert.equal(rounded(LIMIT - 1, 2), 0.76);
  assert.ok(SALT.every(([, salt]) => salt < LIMIT));
  const levels = quoted('13-cicli.md')
    .frames('sale')
    .filter(({ t }) => t > 300)
    .map(({ values }) => values.get('S'));
  assert.ok(Math.min(...levels) > 0.85 && Math.max(...levels) < 1.15);
  quoted('13-cicli.md').says('risulta 0,38', 'a 0,76 sopra', '445 chilogrammi in 64 chilometri quadrati');
});
