// The small cases that open the boxes of chapters 1–9: each number is computed here on its own.
import test from 'node:test';
import assert from 'node:assert/strict';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const binomial = (n, k) => (k === 0 ? 1 : (binomial(n, k - 1) * (n - k + 1)) / k);
/** The probability of k successes out of n. */
const exactly = (n, k, p) => binomial(n, k) * p ** k * (1 - p) ** (n - k);
const sum = (from, to, term) =>
  Array.from({ length: to - from + 1 }, (_, i) => term(from + i)).reduce((a, b) => a + b, 0);
const bits = value => value.toString(2).replaceAll('0', '').length;

test('capitolo 1: i tentativi sullo scarto, la caldaia sporca, la ruota e il lago', () => {
  const { says } = quoted('01-retroazione.md');
  // A deviation of e turns opens the valve by 25 e parts of steam, and each of them is worth 0.16 turns.
  const given = e => 25 * e * 0.16;
  assert.deepEqual(
    [1, 0.5, 0.6].map(e => rounded(given(e), 6)),
    [4, 2, 2.4],
  );
  near(3 - given(0.6), 0.6, 1e-9);
  const speed = g => (g * (100 + 16 * 25)) / (1 + g * 25);
  assert.equal(rounded(speed(0.144), 2), 15.65);
  assert.equal(rounded(0.144 * 100, 1), 14.4);
  assert.equal(rounded(5 * (16 - 15.9) * 0.16, 2), 0.08);
  assert.deepEqual(
    [5, 15, 25].map(q => rounded(1.6 * q)),
    [8, 24, 40],
  );
  assert.equal(7 * (1 + 0.16 * 25), 35);
  assert.deepEqual([rounded(1.1 ** 2, 2), rounded(1.1 ** 3, 2)], [1.21, 1.33]);
  assert.deepEqual([rounded(100 / 1.5), rounded(100 * (2 ** (1 / 1.5) - 1))], [67, 59]);
  says(
    'e gira a 15,65',
    'che vale 0,08 giri',
    'vale 8, 24 e 40',
    'occorre il 21%',
    'occorre il 33%',
    'del 67%',
    'del 59%',
  );
});

test('capitolo 2: il giro fra due vasche, i dadi e le persiane', () => {
  const { says } = quoted('02-omeostato.md');
  assert.deepEqual([rounded(2 * 0.4, 9), rounded(1.5 * 0.8, 9)], [0.8, 1.2]);
  // More throws than the average are needed once in three.
  near((5 / 6) ** 6, 1 / 3, 0.01);
  assert.ok(0.987 ** 77 > 1 / 3);
  const both = sum(0, 400, k => 1 - (1 - (5 / 6) ** k) ** 2);
  assert.deepEqual([6 * 6, 6 + 6, rounded(both, 1)], [36, 12, 8.7]);
  assert.equal(rounded(Math.log(2) / Math.log(6 / 5)), 4);
  assert.deepEqual(
    [Math.log2(6), Math.log2(3)].map(one => rounded(one, 2)),
    [2.58, 1.58],
  );
  assert.equal(rounded(1 / 0.8 ** 10), 9);
  assert.deepEqual([5 ** 3, 5 * 3], [125, 15]);
  says(
    'ne occorrono 8,7',
    'ne ritornano 1,2',
    '2,58 bit',
    'ne rimangono 1,58',
    'Una serra su nove',
    '125 tentativi contro quindici',
  );
});

test('capitolo 4: la coppia, il triangolo, il reticolo estratto a sorte', () => {
  const { says } = quoted('04-vita.md');
  // The columns of the pavement touch six others; a column receives a stone with two, and keeps it with three or five.
  const SIX = [
    [1, 0],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [0, -1],
    [1, -1],
  ];
  const step = stones => {
    const touched = new Map();
    for (const one of stones) {
      const [x, y] = one.split(',').map(Number);
      for (const [a, b] of SIX) touched.set(`${x + a},${y + b}`, (touched.get(`${x + a},${y + b}`) ?? 0) + 1);
    }
    return new Set(
      [...touched].filter(([key, n]) => (stones.has(key) ? n === 3 || n === 5 : n === 2)).map(([key]) => key),
    );
  };
  const pair = new Set(['0,0', '1,0']);
  assert.deepEqual([...step(pair)].toSorted(), ['0,1', '1,-1']);
  const three = step(new Set(['0,0', '1,0', '0,1']));
  assert.equal(three.size, 3);
  assert.ok(!['0,0', '1,0', '0,1'].some(one => three.has(one)));
  assert.equal(2 * 10 + 1, 21);
  const [two, threes] = [2, 3].map(k => exactly(8, k, 0.4));
  assert.deepEqual([rounded(threes, 3), rounded(two, 3)], [0.279, 0.209]);
  assert.deepEqual([rounded(0.6 * threes, 3), rounded(0.4 * (two + threes), 3)], [0.167, 0.195]);
  const next = p => 28 * p ** 3 * (1 - p) ** 5 * (3 - p);
  assert.equal(rounded(next(0.4), 3), 0.362);
  const after = p => Array.from({ length: 200 }).reduce(next, p);
  assert.ok(after(0.15) < 1e-6);
  assert.equal(rounded(after(0.25), 3), 0.37);
  assert.equal(Math.floor(2 ** 25 / 1e6), 33);
  says(
    '0,279',
    '0,209',
    'partendo da 0,15',
    'partendo da 0,25',
    'uno stato su trentatré milioni',
    'un quadrato di 21 caselle',
  );
});

test('capitolo 5: le due file di monete, le guardie e la lettera falsa', () => {
  const { says } = quoted('05-proprio.md');
  const alike = sum(27, 32, k => exactly(32, k, 0.5));
  near(1 / alike, 17_700, 50);
  const match = 1 / 256 + 8 / 512;
  assert.equal(match, 5 / 256);
  assert.deepEqual(
    [10, 35, 60].map(n => rounded(100 * (1 - match) ** n)),
    [82, 50, 31],
  );
  // The false letter takes every stretch of two figures from one of the two authentic ones.
  const stretches = word => [0, 1, 2].map(at => word.slice(at, at + 2));
  const real = ['0011', '1010'].map(stretches);
  stretches('0010').forEach((one, at) => assert.ok(real.some(list => list[at] === one)));
  assert.equal(rounded(20_700 / 1306), 16);
  says('una coppia su 17.700', 'ancora 82 su cento', 'ne giungono 31', '5/256', 'sedici volte tante');
});

test('capitolo 6: i dadi, le cento macchine, il villaggio e l’urna', () => {
  const { says } = quoted('06-contagio.md');
  // Two dice with four faces: a throw in which only one succeeds decides, and both succeed once in seven.
  const [both, one] = [1 / 16, 2 * (1 / 4) * (3 / 4)];
  near(both / (both + one), 1 / 7, 1e-12);
  const gains = struck => (struck / 2) * (1 - struck / 100);
  assert.deepEqual(
    [50, 20, 80].map(gains).map(x => rounded(x, 1)),
    [12.5, 8, 8],
  );
  assert.deepEqual(
    [50, 20, 80].map(struck => struck / 4),
    [12.5, 5, 20],
  );
  assert.deepEqual(
    [1.2, 1.6].map(x => rounded(Math.exp(-x), 2)),
    [0.3, 0.2],
  );
  assert.deepEqual(
    [3, 10].map(R => rounded(1 - 1 / R, 2)),
    [0.67, 0.9],
  );
  near(1 / 4 + (3 / 4) * (1 / 3) ** 2, 1 / 3, 1e-12);
  const village = [4, 1, 1, 1, 1];
  const ends = village.reduce((a, b) => a + b);
  assert.deepEqual([ends / 5, village.reduce((a, k) => a + k * k, 0) / ends], [1.6, 2.5]);
  assert.equal(1 / (1 / 3), 3);
  assert.equal(6 * (1 / 4), 1.5);
  says(
    'una volta su sette',
    'dodici e mezza',
    'e^{-1{,}2} = 0{,}30',
    'nove su dieci',
    '1,6 conoscenti',
    '2,5 conoscenti',
    'occorrono tre estrazioni',
  );
});

test('capitolo 7: la prova di quattro giorni, le schede facili e difficili, il ricordo', () => {
  const { says } = quoted('07-artificiale.md');
  assert.equal(rounded(1 / Math.exp(-4 / 2)), 7);
  const left = arrivals => 50 * 0.1 ** arrivals + 50 * 0.5 ** arrivals;
  assert.deepEqual([left(1), rounded(left(2)), rounded(30 * 0.3)], [30, 13, 9]);
  assert.equal(rounded(256 / 5), 51);
  assert.equal(rounded(256 / 5 / 0.6), 85);
  says(
    'Una volta su sette',
    'se ne aspetterebbe nove. Ne restano tredici',
    'una su cinquantuno',
    'quindi 85 giorni',
  );
});

test('capitolo 8: il registro di una giornata, le anomalie, il freno, la distribuzione', () => {
  const { says } = quoted('08-autoimmunita.md');
  const conquered = x => 0.25 * x * (1 - x / 400);
  const cleaned = x => (20 * x) / (40 + x);
  assert.deepEqual([60, 40].map(conquered), [12.75, 9]);
  assert.deepEqual([60, 40].map(cleaned), [12, 10]);
  for (const x of [52, 308]) near(conquered(x), cleaned(x), 0.02);
  // Four hours of search divided by the number of machines, and one of repair.
  assert.deepEqual(
    [1, 4, 40].map(x => 1 / (4 / x + 1)),
    [1 / 5, 1 / 2, 1 / 1.1],
  );
  const stopped = y => (60 * y * y) / (400 + y * y);
  assert.equal(stopped(10), 12);
  assert.ok(stopped(5) > 3 && stopped(5) < 4);
  assert.ok(1 / stopped(1) > 6 && 1 / stopped(1) < 7);
  assert.equal(rounded(stopped(10) / stopped(1)), 80);
  // With a single anomaly the stops are 60 y / (20 + y), and with checks of a day they balance at forty.
  assert.equal((60 * 40) / (20 + 40), 40);
  const brake = y => 60 / (400 + y * y) - 1 / y;
  assert.deepEqual(
    [10, 20, 30].map(y => rounded(brake(y), 3)),
    [0.02, 0.025, 0.013],
  );
  const losses = days => [(400 * 0.02 * 0.25) / days, (400 * 0.0004 * days) / 2];
  near(losses(1)[0], 2, 1e-12);
  for (const days of [1, 5, 10]) near(losses(days)[0] * losses(days)[1], 0.16, 1e-9);
  near(losses(5)[0], losses(5)[1], 1e-9);
  assert.equal((48 * 144) / (144 + 144), 24);
  says(
    'ne conquista 12,75',
    'a 308',
    'provocano ottanta volte tanti arresti',
    'finirebbe per fermarne quaranta',
    'un’intensità di 0,020',
    'occorre 0,025',
    'e in media due',
  );
});

test('capitolo 9: le quattro schede, la mano di ventiquattro carte', () => {
  const { says } = quoted('09-coevoluzione.md');
  const cards = ['0000', '0101', '1010', '1111'];
  for (const one of cards)
    for (const other of cards.filter(card => card !== one))
      assert.ok([0, 1, 2].every(at => one.slice(at, at + 2) !== other.slice(at, at + 2)));
  const loss = height => (20 * height) / 24;
  assert.deepEqual([rounded(loss(0.1), 3), rounded(loss(0.01), 3)], [0.083, 0.008]);
  assert.equal(rounded((Math.sqrt(2 / Math.PI) * Math.sqrt(3 / 6)) / 24, 3), 0.024);
  // Eleven cards drawn again, when those held are worth 0.62 on average: how often the new sum is greater.
  const a = 0.12 * Math.sqrt(66);
  const tail = sum(0, 20_000, k => Math.exp(-((a + k / 2000) ** 2) / 2)) / 2000 / Math.sqrt(2 * Math.PI);
  assert.equal(rounded(1 / tail), 6);
  assert.equal(bits(0b0101 ^ 0b1010), 4);
  says(
    '0000, 0101, 1010, 1111',
    'e toglie 0,083',
    'aggiunge in media 0,024',
    'la perdita è di 0,008',
    'una volta su sei',
  );
});
