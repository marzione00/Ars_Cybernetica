// The small cases that open the boxes of chapters 10–18: each number is computed here on its own.
import test from 'node:test';
import assert from 'node:assert/strict';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

/** The solutions of a x² + b x + c = 0, the smaller first. */
const roots = (a, b, c) =>
  [-1, 1].map(sign => (-b + sign * Math.sqrt(b * b - 4 * a * c)) / (2 * a)).toSorted((x, y) => x - y);

test('capitolo 10: le dieci case, le famiglie di mitocondri, il copista', () => {
  const { says } = quoted('10-simbiosi.md');
  const pressure = v => (1 - v) / v;
  assert.deepEqual(
    [0.8, 0.6].map(v => rounded(pressure(v), 2)),
    [0.25, 0.67],
  );
  assert.deepEqual(
    [0.8, 0.6].map(v => rounded(0.5 - pressure(v), 2)),
    [0.25, -0.17],
  );
  // A hundred lodgers drawn from a house half defective: between forty and sixty are, almost always.
  let row = 1;
  let share = 0;
  for (let k = 0; k <= 60; k++) {
    if (k >= 40) share += row / 2 ** 100;
    row = (row * (100 - k)) / (k + 1);
  }
  assert.ok(share > 0.96);
  const intact = letters => 0.99 ** letters;
  assert.equal(rounded(10 * intact(10)), 9);
  assert.ok(intact(100) > 1 / 3 && 3 * intact(100) > 1);
  assert.equal(rounded(1 / intact(200)), 7);
  assert.ok(3 * intact(200) < 1 / 2);
  assert.equal(rounded(1 / 0.98 ** 69), 4);
  near(1 / 0.98 ** 300, 400, 30);
  says(
    'è 0,25',
    'sale a 0,67',
    'chi ospita perde 0,17',
    'fra quaranta e sessanta',
    'una su sette',
    'una copia su quattro',
    'ogni quattrocento circa',
  );
});

test('capitolo 11: le capre e i posti, l’inverno, la notizia in ritardo, gli isolotti', () => {
  const { says } = quoted('11-popolazioni.md');
  const growth = goats => 0.4 * goats * (1 - goats / 400);
  assert.deepEqual(
    [10, 200, 390].map(one => rounded(growth(one), 1)),
    [3.9, 40, 3.9],
  );
  const herd = quota => [-1, 1].map(sign => 200 * (1 + sign * Math.sqrt(1 - quota / 40)));
  assert.deepEqual(
    herd(35).map(one => rounded(one)),
    [129, 271],
  );
  assert.deepEqual(
    herd(36).map(one => rounded(one)),
    [137, 263],
  );
  assert.deepEqual(
    [35, 36].map(quota => rounded(herd(quota)[1] / 2)),
    [135, 132],
  );
  // The deviation follows the value that it had five years earlier.
  const steps = 1000;
  const past = Array.from({ length: 5 * steps + 1 }, () => 100);
  for (let i = 0; i < 20 * steps; i++) past.push(past.at(-1) - (0.4 * past.at(-5 * steps - 1)) / steps);
  const at = years => past[5 * steps + years * steps];
  assert.deepEqual(
    [at(5), at(7.5)].map(one => rounded(one)),
    [-100, -150],
  );
  // Without losses a third of the islets is empty, and it remains so after thirty-three have been lost.
  const empty = 0.1 / 0.3;
  assert.deepEqual([rounded(100 * (1 - empty)), rounded(100 * (1 - 0.33 - empty))], [67, 34]);
  const margin = Math.sqrt(1 - 28.8 / 30);
  assert.deepEqual(
    [125 * (1 + margin), 125 * (1 - margin)].map(one => rounded(one)),
    [150, 100],
  );
  says(
    'a 271',
    'ne restano 135',
    'ne lascia 132',
    'ne mancano centocinquanta',
    '67 abitati e 33 vuoti',
    'abitati 34',
    'si mantiene a 150',
  );
});

test('capitolo 12: gli anni di abbondanza, la gobba, le provette e le due specie', () => {
  const { says } = quoted('12-predazione.md');
  assert.equal(rounded(1 / (Math.exp(0.005 * 30) - 1)), 6);
  assert.equal(rounded(1 / (1 - Math.exp(-0.005 * 30))), 7);
  const fed = goats => (0.4 / 8) * (1 - goats / 400) * (goats + 100);
  assert.deepEqual(
    [50, 150, 250].map(one => rounded(fed(one), 1)),
    [6.6, 7.8, 6.6],
  );
  assert.equal(rounded(0.36 * 433), 156);
  assert.equal(rounded(2.2 * 129), 284);
  assert.equal(rounded(2.2 * 0.36, 2), 0.79);
  // Two species of which each gives back to the other one and a half times its own deviation.
  const course = sign => {
    let [u, v] = [10, 10];
    for (let i = 0; i < 20_000; i++) [u, v] = [u + 0.001 * (sign * 1.5 * v - u), v + 0.001 * (1.5 * u - v)];
    return Math.hypot(u, v);
  };
  assert.ok(course(1) > 1000);
  assert.ok(course(-1) < 1e-6);
  assert.equal(0.5 * 0.9, 0.45);
  says(
    'è 6,6 cani, con 150 è 7,8',
    'contano quanto 156',
    'basterebbe a 284',
    'il prodotto vale 0,79',
    'è 0,45',
  );
});

test('capitolo 13: le due colate, le venti specie, le due monete', () => {
  const { says } = quoted('13-comunita.md');
  const ferns = (start, years) => 1 / 9 + (start - 1 / 9) * Math.exp(-0.045 * years);
  assert.deepEqual(
    [50, 100].map(years => [1, 0].map(one => rounded(100 * ferns(one, years)))),
    [
      [20, 10],
      [12, 11],
    ],
  );
  assert.deepEqual(
    [20, 30].map(one => [rounded(0.03 * (60 - one), 1), 0.05 * one]),
    [
      [1.2, 1],
      [0.9, 1.5],
    ],
  );
  const [inside, outside] = [1 / 0.05, 1 / 0.03];
  assert.equal(rounded(outside), 33);
  near(inside / (inside + outside), 3 / 8, 1e-12);
  assert.equal((60 * 3) / 8, 22.5);
  const harvests = [50, 150].flatMap(one => [50, 150].map(other => one + other));
  assert.equal(harvests.filter(one => one === 200).length / harvests.length, 1 / 2);
  says(
    'il 20% dell’una e il 10% dell’altra',
    'il 12% e l’11%',
    'ne arrivano 1,2',
    'ne arrivano 0,9 e ne scompaiono 1,5',
    'tre ottavi di sessanta fanno 22,5',
    'il raccolto è 200',
  );
});

test('capitolo 14: la cisterna, i duecento pianeti, i due assetti', () => {
  const { says } = quoted('14-gaia.md');
  assert.deepEqual(
    [500, 1500, 1000].map(one => 100 - one / 10),
    [50, -50, 0],
  );
  const again = groups => {
    const first = groups.reduce((total, [n, p]) => total + n * p, 0);
    return [first, groups.reduce((total, [n, p]) => total + n * p * p, 0) / first];
  };
  for (const [groups, share] of [
    [[[200, 0.07]], 0.07],
    [
      [
        [14, 1],
        [186, 0],
      ],
      1,
    ],
    [
      [
        [35, 0.4],
        [165, 0],
      ],
      0.4,
    ],
  ]) {
    const [first, second] = again(groups);
    near(first, 14, 1e-9);
    near(second, share, 1e-9);
  }
  assert.equal(3e9 / 1e8, 30);
  says(
    'Si ferma a mille',
    'trentacinque hanno una probabilità di 0,4',
    'cento volte su centouno',
    'trenta periodi',
  );
});

test('capitolo 15: la serra riscaldata di un grado, il costo del pigmento', () => {
  const { says } = quoted('15-daisyworld.md');
  const grows = degrees => 1 - 0.003265 * (22.5 - degrees) ** 2;
  assert.deepEqual(
    [18.5, 17.5, 28.5].map(one => rounded(grows(one), 2)),
    [0.95, 0.92, 0.88],
  );
  // The white flowers, which pay c, grow as fast as the grey ones, which are five degrees warmer.
  const white = c => 22.5 + roots(0.003265 * c, 0.03265, 0.003265 * 25 - c)[1];
  assert.deepEqual(
    [0.1, 0.2].map(c => rounded(white(c), 1)),
    [23.1, 25.9],
  );
  for (const c of [0.1, 0.2]) near((1 - c) * grows(white(c)), grows(white(c) + 5), 1e-9);
  says('0,95 in luogo di 0,92', 'scendono a 0,88', 'a 23,1 gradi', 'i grigi a 28,1', 'a 25,9 e a 30,9');
});

test('capitolo 16: dieci gradi in più, la ruota che perde, i golfi', () => {
  const { says } = quoted('16-cicli.md');
  assert.equal(rounded(Math.exp(10 / 13.7)), 2);
  const gas = Math.exp(-10 / 4.33);
  assert.equal(rounded(gas, 1), 0.1);
  assert.equal(rounded(gas ** 0.3, 1), 0.5);
  const less = Math.exp(-4.87 / 13.7 / 0.3);
  assert.deepEqual(
    [rounded(less, 2), rounded(less ** 0.3, 2), rounded(Math.exp(4.87 / 13.7), 2)],
    [0.31, 0.7, 1.43],
  );
  assert.equal(50 / 10, 5);
  assert.equal(rounded(1 / (1 + 4.33 / 13.7), 2), 0.76);
  assert.equal(rounded(1 / Math.exp(-60 / 20)), 20);
  assert.deepEqual([0.75 + 60 / 80, rounded(0.75 ** 3, 2)], [1.5, 0.42]);
  says(
    'con il 31% del gas',
    'per 1,43',
    'per 0,70',
    'rimarrebbero tre quarti',
    'da 0,75 a 1,5',
    'lo riducono da uno a 0,42',
  );
});

test('capitolo 17: un grado in meno a quindici e a otto sotto zero', () => {
  const { says } = quoted('17-instabilita.md');
  const emitted = degrees => 4 * 0.61 * 5.67e-8 * (273.15 + degrees) ** 3;
  assert.deepEqual(
    [15, -8].map(one => rounded(emitted(one), 1)),
    [3.3, 2.6],
  );
  const absorbed = (1361 / 4) * (0.4 / 20);
  assert.equal(rounded(absorbed, 1), 6.8);
  assert.equal(rounded(absorbed - emitted(-8), 1), 4.2);
  says('è diminuita di 6,8', 'Ne perde 4,2 più di prima');
});

test('capitolo 18: le due posizioni, la prua, i pianeti fragili e robusti', () => {
  const { says } = quoted('18-regolatori.md');
  const shares = [1, 2 * Math.SQRT2, 2];
  const total = shares.reduce((a, b) => a + b);
  assert.equal(rounded(shares.reduce((a, one, k) => a + k * one, 0) / total, 2), 1.17);
  // Without a pull the ship covers as many degrees as its inertia, in minutes, times its turning.
  let [angle, turning] = [20, -2];
  for (let i = 0; i < 200_000; i++) [angle, turning] = [angle + turning / 1000, turning - turning / 8000];
  near(angle, 20 - 2 * 8, 0.01);
  assert.equal(20 - 2 * 12, -4);
  const alive = age => 100 * 0.2 ** age + 100 * 0.6 ** age;
  assert.deepEqual(
    [1, 2, 3].map(age => rounded((100 * alive(age)) / alive(age - 1))),
    [40, 50, 56],
  );
  says(
    'sale a 1,17',
    'cioè sedici',
    'Si fermerà a quattro gradi',
    'saranno ventiquattro',
    'il 40%, il secondo il 50% dei rimasti, il terzo il 56%',
  );
});
