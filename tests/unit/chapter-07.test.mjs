// The numbers quoted in chapter 7, «Un’immunità costruita», and the measures that its figures draw.
import test from 'node:test';
import assert from 'node:assert/strict';
import { atLeast, steady } from '../../site/assets/figures/memory/balance.mjs';
import { ATTACKS } from '../../site/assets/figures/memory/incidents.mjs';
import { othersReplaced, story } from '../../site/assets/figures/memory/lives.mjs';
import { BALANCE, HABIT, NEVER, RECALL, TRIALS } from '../../site/assets/figures/memory/measured.mjs';
import { passes } from '../../site/assets/figures/memory/patience.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { holes, randomStrings, recognisable } from '../../site/assets/system/strings.mjs';
import { measure } from '../support/office.mjs';
import { quoted, rounded } from '../support/quoted.mjs';
import { BEST, stopped } from '../../site/assets/figures/memory/archive.mjs';
import { near } from '../support/numbers.mjs';

const { shown, means, says } = quoted('07-artificiale.md');
const mean = (name, params, times = 120) => means(name, params, times).map(one => one.mean);
const P = 5 / 256;
/** In how many places two strings of bits differ. */
const different = (a, b) => (a ^ b).toString(2).replaceAll('0', '').length;

test('i giorni di prova', () => {
  assert.equal(rounded(shown('ufficio')[1], 2), 0.71);
  near(mean('ufficio')[1], 0.7, 0.03);
  near(mean('ufficio', { T: 1 })[1], 5, 0.1);
  near(mean('ufficio', { T: 10 })[1], 1 / 40, 0.006);
  near(mean('ufficio')[0], 0.36, 0.01);
  assert.ok(mean('ufficio', { T: 10 })[0] > 0.5);
  const { mistakes, passed } = steady();
  assert.deepEqual([rounded(mistakes, 2), rounded(passed, 2)], [0.69, 0.36]);
  assert.deepEqual([rounded(60 * P, 2), rounded(60 * P * Math.exp(-2), 2)], [1.17, 0.16]);
  assert.equal(rounded(4 / 18, 2), 0.22);
  // 5.2 detectors a day, of which 13% give a false alarm.
  assert.equal(rounded(5.2 * 0.133, 2), 0.69);
  assert.ok(1 / passed < 3 && 1 / passed > 2.5);
  says('0,71 falsi allarmi', 'il 36% del totale', '1{,}17', '0{,}16', 'è 0,69 falsi', 'media 0,70');
});
test('il ricambio', () => {
  const [short, long] = [mean('ricambio'), mean('ricambio', { V: 400 })];
  near(short[0], 0.61, 0.025);
  near(short[1], 0.99, 0.01);
  near(long[0], 0.74, 0.025);
  near(long[1], 0.86, 0.02);
  assert.equal(rounded(NEVER.replaced[0] ** 2, 3), 0.126);
  assert.equal(rounded(Math.exp(-20 / 14), 2), 0.24);
  says('dal 61 al 74%', 'dal 99 all’86%', 'il 35,5% delle schede', 'il 12,6%', 'il 23,8%');
});
test('le lacune dei quattro uffici', () => {
  const counts = [];
  // How many places separate each hole that the four offices share from the nearest card of the island.
  const distances = [];
  for (let seed = 1; seed <= 200; seed++) {
    const random = generator(seed);
    const own = randomStrings(60, 16, random);
    // The order in which each office reads the places; the first one reads them as they are.
    const orders = Array.from({ length: 4 }, (_, office) => {
      const order = [...Array(16).keys()];
      for (let i = office ? 15 : 0; i > 0; i--) {
        const j = random.below(i + 1);
        [order[i], order[j]] = [order[j], order[i]];
      }
      return item => order.reduce((value, from, to) => value | (((item >>> from) & 1) << to), 0) >>> 0;
    });
    const seen = orders.map(read => recognisable(own.map(read), 16, 8));
    const first = holes(own, 16, 8);
    const shared = first.filter(item => seen.every((can, k) => !can(orders[k](item))));
    if (seed <= 30) counts.push([first.length, shared.length]);
    distances.push(...shared.map(item => Math.min(...own.map(one => different(one, item)))));
  }
  assert.deepEqual(counts[0], [258, 2]);
  assert.equal(rounded(counts.reduce((sum, [one]) => sum + one, 0) / 30), 253);
  assert.equal(
    counts.reduce((sum, [, all]) => sum + all, 0),
    16,
  );
  assert.equal(distances.length, 87);
  assert.equal(distances.filter(one => one === 1).length, 84);
  says('258 lacune', 'in media 253', 'in tutto sedici', 'le lacune comuni sono 87, e 84 di esse');
});
test('la soglia', () => {
  const [one, three, six] = [1, 3, 6].map(k => mean('soglia', { k }, 200));
  near(one[0], 0.69, 0.03);
  near(three[0], 0.14, 0.015);
  assert.ok(six[0] < 0.005);
  near(one[1], 0.67, 0.02);
  near(three[1], 0.63, 0.02);
  near(six[1], 0.29, 0.02);
  near(mean('soglia', { m: 2 })[1], 0.22, 0.02);
  assert.ok(mean('soglia', { m: 1 })[1] < 0.04);
  assert.equal(rounded(passes.own(1), 2), 0.39);
  near(14 * atLeast(1, 0.5), 5.5, 0.05);
  says('da 0,69 a 0,14', 'dal 67 al 63%', 'al 29%', 'nel 22% dei casi', 'il 39% dei giorni');
});
test('la memoria, e l’isola che cambia', () => {
  const at = params => mean('memoria', params, 200);
  const [none, ten, twenty, fifty] = [0, 10, 20, 50].map(m => at({ m }));
  near(none[0], 0.6, 0.02);
  near(twenty[0], 0.91, 0.02);
  assert.ok(ten[0] - none[0] > 3 * (twenty[0] - ten[0]));
  near(none[1], 0.63, 0.025);
  near(twenty[1], 0.7, 0.025);
  near(fifty[2], 0.17, 0.01);
  assert.ok(Math.abs(fifty[0] - twenty[0]) < 0.01);
  const [slow, fast] = [0.01, 0.05].map(c => at({ c }));
  near(slow[0], 0.75, 0.025);
  near(fast[0], 0.62, 0.025);
  assert.deepEqual([rounded(100 * slow[2]), rounded(100 * fast[2])], [7, 2]);
  const lasts = c => 1 / (c * 60 * P);
  assert.deepEqual([rounded(lasts(0.01)), rounded(lasts(0.05))], [85, 17]);
  assert.equal(rounded(1 / (0.005 * 120 * P)), 85);
  says('il 60% dei ritorni', 'il 91%', 'dal 63 al 70%', 'dal 91 al 75%', 'sono il 62%');
});
test('la figura delle vite racconta ciò che è accaduto', () => {
  const told = story();
  assert.ok(told.first.found && told.back.remembered);
  const { serving, replaced } = othersReplaced(told);
  assert.equal(serving, replaced);
});
test('i dati pubblicati su LISYS', () => {
  assert.deepEqual(
    ATTACKS.map(([packets]) => packets),
    [12, 27, 56, 284, 576],
  );
  assert.equal(ATTACKS[0][1], 1);
  assert.equal(rounded(643775165 / 1e6), 644);
  // Seventy-two seconds for each detector.
  near((643775165 * 70) / (365.25 * 24 * 3600), 1429, 2);
});
test('le misure disegnate dalle figure sono quelle che si ottengono ripetendole', () => {
  const brief = { runs: 80 };
  for (const [trial, share, mistakes] of TRIALS) {
    const seen = measure({ trial }, {}, brief);
    near(seen.trial, share, 0.01, `prova ${trial}`);
    near(seen.mistakes, mistakes, 0.04 * mistakes + 0.02, `prova ${trial}`);
  }
  for (const [name, life] of [
    ['replaced', 14],
    ['same', 1e6],
  ]) {
    const { never } = measure(
      { life },
      { visits: [{ count: 20, rate: 1, copies: 5 }] },
      { days: 320, runs: 300, skip: 20 },
    );
    NEVER[name].forEach((share, i) => near(never[i], share, 0.02, `${name} ${i}`));
  }
  for (const [days, ...shares] of HABIT)
    [0, 20].forEach((places, i) => {
      const visits = [{ count: 10, rate: 10 / days, copies: 5 }];
      const { found } = measure({ places }, { visits }, { runs: days > 10 ? 160 : 60 });
      near(found[0], shares[i], 0.035, `ogni ${days} giorni, ${places} posti`);
    });
  const visits = [
    { count: 10, rate: 0.2, copies: 5 },
    { count: 5000, rate: 0.1, copies: 5 },
  ];
  for (const [renewal, ...shares] of RECALL)
    [0, 20].forEach((places, i) => {
      const { found } = measure({ threshold: 3, places }, { renewal, visits }, { runs: 120 });
      near(found[0], shares[i], 0.035, `ricambio ${renewal}, ${places} posti`);
    });
  for (const [name, places] of [
    ['forgetful', 0],
    ['mindful', 20],
  ])
    BALANCE[name].forEach(([mistakes, share], i) => {
      const seen = measure({ threshold: i + 1, places }, { renewal: 0.01, visits }, { runs: 100 });
      near(seen.mistakes, mistakes, 0.05 * mistakes + 0.015, `${name} ${i + 1}`);
      near((2 * seen.found[0] + seen.found[1]) / 3, share, 0.035, `${name} ${i + 1}`);
    });
});
test('la durata di un ricordo si ricava anche dai falsi allarmi', () => {
  const visits = [
    { count: 10, rate: 0.2, copies: 5 },
    { count: 5000, rate: 0.1, copies: 5 },
  ];
  const [without, withMemory] = [0, 20].map(places =>
    measure({ threshold: 3, places }, { renewal: 0.01, visits }, { runs: 200 }),
  );
  near(100 * withMemory.kept, 7.3, 0.4);
  near(without.mistakes, 0.29, 0.015);
  near(withMemory.mistakes, 0.37, 0.015);
  says('in media 7,3', 'da 0,29 a 0,37');
});
test('i due esercizi a mano', () => {
  assert.deepEqual([rounded(20 / 34, 2), rounded(4 / 18, 2), rounded(70 / 20, 1)], [0.59, 0.22, 3.5]);
  const lasts = 1 / (0.005 * 120 * P);
  assert.deepEqual(
    [30, 300].map(days => rounded(lasts / (lasts + days), 2)),
    [0.74, 0.22],
  );
});
test('quante voci conviene conservare', () => {
  const best = params =>
    Array.from({ length: 200 }, (_, i) => i + 1).reduce((a, b) =>
      shown('archivio', { ...params, L: b })[0] > shown('archivio', { ...params, L: a })[0] ? b : a,
    );
  assert.equal(best({}), 32);
  assert.equal(BEST, 32);
  near(shown('archivio', { L: 32 })[0], stopped(32), 1e-9);
  assert.ok(best({ u: 0.1 }) < 32);
  says('conservare trentadue voci');
});
