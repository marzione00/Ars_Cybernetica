// The numbers quoted in chapter 11, «I limiti della crescita».
import test from 'node:test';
import assert from 'node:assert/strict';
import { FORKS } from '../../site/assets/figures/crowd/branches.mjs';
import { LIMIT } from '../../site/assets/figures/crowd/censuses.mjs';
import { HARSH, births, deaths, rest } from '../../site/assets/figures/crowd/crowding.mjs';
import { END, counted, left } from '../../site/assets/figures/crowd/lost.mjs';
import {
  CENSUSES,
  RESTS,
  balances,
  colony,
  doomsday,
  gain,
  pearl,
  visited,
} from '../../site/assets/figures/crowd/model.mjs';
import { ISLETS, LOST, PEOPLED } from '../../site/assets/figures/crowd/butterflies.mjs';
import { COURSES } from '../../site/assets/figures/crowd/swing.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { all, frames, means, shown, says } = quoted('11-popolazioni.md');
const course = (name, params, state = 'N') =>
  frames(name, params).map(({ t, values }) => ({ t, x: values.get(state) }));
const at = (list, time) => list.findLast(({ t }) => t <= time + 1e-9).x;
/** The first time at which a herd has less than two animals. */
const empties = list => list.find(({ x }) => x < 2)?.t;

test('la formula del 1960 e i batteri che peserebbero più della Terra', () => {
  assert.equal(rounded(doomsday(1990), 1), 5);
  near(doomsday(1960), 3, 0.25);
  assert.ok(doomsday(2026.8) > 1000);
  // A bacterium weighs a millionth of a millionth of a gram, the Earth six thousand million million million tonnes.
  const hours = Math.log2(5.97e24 / 1e-15) / 3;
  assert.ok(hours > 40 && hours < 48);
  says('Per il 1990 dava 5,0 miliardi', 'in meno di due giorni');
});
test('i conti di Galatea', () => {
  const goats = course('capre');
  assert.deepEqual(
    [4, 8, 12].map(year => Math.round(at(goats, year))),
    [45, 154, 303],
  );
  assert.ok(at(goats, 20) > 390 && at(goats, 20) < 400);
  assert.equal(gain(200), 40);
  says('Erano diventate 45, poi 154, poi 303', 'le 40 capre l’anno già trovate', '\\approx 154');
});
test('la curva di Pearl e Reed', () => {
  assert.equal(Math.round(LIMIT), 197);
  assert.equal(Math.round(pearl(1950)), 149);
  const [before, after] = [1960, 1970].map(year => CENSUSES.find(([one]) => one === year)[1]);
  // The country went from 179 to 203 million at a steady pace: the limit was passed about 1967.
  near(1960 + (10 * (LIMIT - before)) / (after - before), 1967, 0.7);
  for (const [year, people] of CENSUSES.filter(([one]) => one <= 1950))
    assert.ok(Math.abs(pearl(year) / people - 1) < 0.035, String(year));
  says('un limite di 197 milioni', 'prevedeva 149 milioni di abitanti, e se ne contarono 151', '331 milioni');
});
test('nascite e morti si incrociano, e un inverno duro sposta l’incrocio', () => {
  near(births(400), deaths(400), 1e-12);
  near(births(rest(HARSH)), deaths(rest(HARSH), HARSH), 1e-12);
  near(births(50) - deaths(50), gain(50) / 50, 1e-12);
  assert.equal(rest(HARSH), 300);
});
test('la quota fissa, l’inverno e il margine', () => {
  assert.deepEqual(balances().map(Math.round), [137, 263]);
  const herd = params => course('prelievo', params, 'A');
  const fixed = herd();
  assert.ok(at(fixed, 10.5) < 137);
  near(empties(fixed) - 10.25, 22, 0.5);
  assert.equal(empties(herd({ q: 35 })), undefined);
  assert.equal(empties(herd({ w: 0 })), undefined);
  const [, part] = shown('prelievo');
  near(part, 200, 0.5);
  const back = course('prelievo', {}, 'B');
  near(at(back, 25), 190, 1);
  near((8 / 9) * 40, 35.6, 0.05);
  says('Il primo scende a 132', 'ventidue anni dopo', '35{,}6', 'si trovano appunto 137 e 263 capre');
  assert.equal(Math.round(balances()[1] / 2), 132);
});
test('le mosche di Nicholson', () => {
  const late = course('mosche', {}, 'A').filter(({ t }) => t > 200);
  const sizes = late.map(({ x }) => x);
  near(Math.min(...sizes), 1.5, 0.1);
  near(Math.max(...sizes), 4, 0.1);
  const peaks = late.filter(({ x }, i) => i && i < late.length - 1 && x > late[i - 1].x && x > late[i + 1].x);
  near((peaks.at(-1).t - peaks[0].t) / (peaks.length - 1), 35, 2);
  const calm = course('mosche', { m: 0.5 }, 'A').filter(({ t }) => t > 300);
  assert.ok(Math.max(...calm.map(({ x }) => x)) - Math.min(...calm.map(({ x }) => x)) < 0.02);
  says('fra 1,5 e 4 migliaia', 'ogni cinque settimane');
});
test('il pascolo che ricresce tardi', () => {
  const short = course('ritardo', { d: 3 }).map(({ x }) => x);
  near(Math.max(...short), 589, 1);
  near(short.at(-1), 400, 1);
  const long = course('ritardo').filter(({ t }) => t > 50);
  near(Math.max(...long.map(({ x }) => x)), 1160, 1);
  near(Math.min(...long.map(({ x }) => x)), 27, 1);
  const peaks = long.filter(({ x }, i) => i && i < long.length - 1 && x > long[i - 1].x && x > long[i + 1].x);
  near(peaks[1].t - peaks[0].t, 22, 0.6);
  near(Math.PI / 2 / 0.4, 3.9, 0.05);
  assert.ok(1 / Math.E / 0.4 < 1 && 1 / Math.E / 0.4 > 0.9);
  assert.ok(Math.max(...COURSES[2].map(([, goats]) => goats)) > 1000);
  assert.ok(Math.min(...COURSES[2].filter(([year]) => year > 15).map(([, goats]) => goats)) < 30);
  says('arriva a 589 capre', 'da 1.160 capre a 27 ogni ventidue anni', 'a 3,9 anni');
});
test('una generazione all’anno: un valore, due, quattro, moltissimi', () => {
  assert.deepEqual(
    [1.8, 2.3, 2.6].map(rate => visited(rate).length),
    [1, 2, 4],
  );
  assert.ok(visited(3).length > 30);
  assert.ok(visited(FORKS[0] - 0.05).length === 1 && visited(FORKS[0] + 0.05).length === 2);
  assert.ok(visited(FORKS[1] - 0.02).length === 2 && visited(FORKS[1] + 0.02).length === 4);
});
test('la colonia di berte e la sua soglia', () => {
  assert.deepEqual(RESTS.map(Math.round), [121, 829]);
  for (const pairs of RESTS) near(colony(pairs), 0, 1e-9);
  assert.ok(shown('berte', { n: 125 })[1] > 700);
  near(course('berte', { n: 115 }).find(({ x }) => x < 10).t, 35, 0.5);
  // The gulls that a colony can bear: the greatest value of (1 - N/1000)(N + 50) / 5.
  const most = ((1 - 475 / 1000) * 525) / 5;
  assert.ok(most > 55 && most < 55.5);
  says('si avvicina a 829', 'Con 115 scompare in trentacinque anni', 'A 55 i due punti');
});
test('i branchi piccoli scompaiono per caso', () => {
  const gone = (K, s = 0.3) => means('branchi', { K, s })[0].mean;
  near(gone(40), 0.015, 0.008);
  near(gone(20), 0.2, 0.02);
  near(gone(10), 0.76, 0.03);
  near(gone(20, 0), 0.02, 0.01);
  near(gone(20, 0.6), 0.74, 0.03);
  says('uno o due su cento, con venti uno su cinque, con dieci tre su quattro');
});
test('gli isolotti delle farfalle', () => {
  const share = w => means('arcipelago', { w })[0].mean;
  near(share(0), 2 / 3, 0.02);
  near(share(0.3), 1 / 3, 0.02);
  const empty = all('arcipelago', { w: 0.5 }, 200).filter(([value]) => value === 0).length / 200;
  near(empty, 0.42, 0.05);
  near(END, 2 / 3, 1e-12);
  near(left(0.3), 0.3667, 1e-3);
  near(counted(0), left(0), 0.03);
  assert.ok(counted(0.5) < left(0.5));
  assert.equal(ISLETS.length, 12);
  assert.ok(PEOPLED[2].every(i => !LOST.includes(i)));
  says('in circa quattro casi su dieci');
});
test('gli esercizi', () => {
  // A third dies: the two thirds of the greater equilibrium are the smaller one when the root is a fifth.
  near((2 / 3) * (1 + 1 / 5), 1 - 1 / 5, 1e-12);
  near(30 * (1 - 1 / 25), 28.8, 1e-12);
  says('$q \\leq 28{,}8$', 'Se ne possono perdere al massimo 44', 'scende da 2 a 1,25');
});
