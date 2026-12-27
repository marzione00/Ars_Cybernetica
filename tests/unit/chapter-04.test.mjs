// The numbers quoted in chapter 4, «Il gioco della vita», and the forms of the game.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LEFT, SOWN, balanced, mixed } from '../../site/assets/figures/life/model.mjs';
import { course, BLOW, END } from '../../site/assets/figures/life/blow.mjs';
import { MEETING, meeting } from '../../site/assets/figures/life/gate.mjs';
import { wounds } from '../../site/assets/figures/life/wound.mjs';
import { FORMS, put } from '../../site/assets/system/forms.mjs';
import { Board } from '../../site/assets/system/life.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { all, means, says } = quoted('04-vita.md');
const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
const middle = list => list.toSorted((a, b) => a - b)[Math.floor(list.length / 2)];
const mean = list => list.reduce((a, b) => a + b, 0) / list.length;
const run = (board, generations) => {
  for (let i = 0; i < generations; i++) board.step();
  return board;
};
/** After how many generations a board begins to repeat. */
const rest = (board, most) => {
  const seen = new Map();
  for (let i = 0; i <= most; i++) {
    if (seen.has(board.key)) return seen.get(board.key);
    seen.set(board.key, i);
    board.step();
  }
  return null;
};
const sown = (lattice, n, share, seed, rule) => {
  const board = new Board(lattice, n, n, rule);
  board.sow(share, generator(seed));
  return board;
};

test('ogni forma ha il periodo e lo spostamento dichiarati', () => {
  const side = 120;
  for (const [lattice, forms] of Object.entries(FORMS))
    for (const [name, { period, gone = [0, 0], late = 0 }] of Object.entries(forms)) {
      if (!period || name === 'gun') continue;
      const board = run(put(new Board(lattice, side), name), late);
      const moved = board.cells.reduce((set, alive, i) => {
        if (!alive) return set;
        const [x, y] = [i % side, Math.floor(i / side)];
        const row = y + gone[1];
        const half = lattice === 'hexagon' ? ((row & 1) - (y & 1) - gone[1]) / -2 : 0;
        return set.add(board.at(x + gone[0] + half, row));
      }, new Set());
      const alive = () => new Set([...board.cells.keys()].filter(i => board.cells[i]));
      for (let t = 1; t <= period; t++) {
        board.step();
        const same = alive().symmetricDifference(moved).size === 0;
        assert.equal(same, t === period, `${lattice} ${name} ${t}`);
      }
    }
});
test('i numeri della regola sono scelti con cura', () => {
  const near = [
    { birth: [2], stay: [2, 3] },
    { birth: [4], stay: [2, 3] },
    { birth: [3], stay: [1, 3] },
    { birth: [3], stay: [3] },
    { birth: [3], stay: [2] },
    { birth: [3], stay: [2, 4] },
  ];
  const [wild, ...calm] = near;
  for (const rule of calm)
    for (const seed of [1, 2, 3]) assert.ok(rest(sown('square', 100, 0.4, seed, rule), 60) < 50);
  assert.equal(rest(sown('square', 100, 0.4, 1, wild), 300), null);
  assert.ok(Math.abs(run(sown('square', 100, 0.4, 1, wild), 300).living / 1e4 - 0.35) < 0.015);
  assert.ok([1, 4, 5].every(seed => rest(sown('square', 100, 0.4, seed), 1000) === null));
  // The glider belongs to the rule of Conway alone.
  for (const rule of near)
    assert.notEqual(run(put(new Board('square', 60, 60, rule), 'glider'), 8).living, 5);
});
test('le partite cominciate a caso', () => {
  const games = all('partita', {}, 40);
  near(middle(games.map(([, , from]) => from || 2000)), 900, 150, 'quiete');
  near(mean(games.map(([, end]) => end)), 0.032, 0.006, 'ceneri');
  near(mean(games.map(([first]) => first)), mixed('square', 0.4), 0.004, 'prima generazione');
  const pavement = all('selciato', {}, 40);
  assert.ok(middle(pavement.map(([, , from]) => from)) < 100);
  near(mean(pavement.map(([, end]) => end)), 0.017, 0.002);
  near(means('selciato', { p: 0.5 }, 40)[0].mean, 41 / 128, 0.004);
  assert.equal(mixed('hexagon', 0.5), 41 / 128);
});
test('le ceneri non dipendono dall’inizio', () => {
  // Fewer and smaller boards than those of the figure, for a few of its points.
  for (const share of [0.2, 0.6]) {
    const left = [1, 2, 3, 4, 5, 6].map(seed => run(sown('square', 100, share, seed), 3000).living / 1e4);
    near(mean(left), LEFT.square[SOWN.indexOf(share)], 0.005, `quadrati ${share}`);
  }
  assert.equal(run(sown('square', 100, 0.9, 1), 50).living, 0);
  for (const share of [0.05, 0.2, 0.5, 0.9]) {
    const left = [1, 2, 3, 4, 5, 6, 7, 8].map(
      seed => run(sown('hexagon', 100, share, seed), 400).living / 1e4,
    );
    near(mean(left), LEFT.hexagon[SOWN.indexOf(share)], 0.0025, `esagoni ${share}`);
  }
});
test('il calcolo che suppone i vicini indipendenti', () => {
  const formula = p => 28 * p ** 3 * (1 - p) ** 5 * (3 - p);
  for (const p of [0.1, 0.4, 0.7]) near(mixed('square', p), formula(p), 1e-12);
  assert.equal(rounded(mixed('square', 0.4), 3), 0.362);
  assert.equal(rounded(balanced('square'), 2), 0.37);
  near(formula(0.192), 0.192, 5e-4);
  assert.ok(formula(0.19) < 0.19 && formula(0.195) > 0.195);
  // Shuffled at every generation, the board stays where the calculation says.
  const random = generator(3);
  const board = sown('square', 128, 0.4, 3);
  for (let i = 0; i < 60; i++) {
    board.step();
    for (let j = board.cells.length - 1; j > 0; j--) {
      const k = Math.floor(random.share() * (j + 1));
      [board.cells[j], board.cells[k]] = [board.cells[k], board.cells[j]];
    }
  }
  near(board.living / 128 ** 2, balanced('square'), 0.015);
  says('sbaglia di dodici volte', 'Prevede il 37 per cento');
});
test('un colpo a metà della partita', () => {
  const blows = means('colpo', {}, 40);
  near(blows[0].mean, 0.036, 0.008, 'prima');
  assert.ok(blows[1].mean > blows[0].mean + 0.01);
  near(blows[2].mean, 0.033, 0.006, 'dopo');
  near(blows[3].mean, 0.25, 0.07, 'rimaste');
  const at = course();
  assert.ok(at(BLOW).length > at(BLOW - 1).length);
  near(at(END).length / at(BLOW - 1).length, 1, 0.1);
});
test('l’aliante ferito, il cannone, la porta', () => {
  const all = wounds();
  assert.deepEqual([all.length, all.filter(({ left }) => !left).length], [22, 9]);
  assert.equal(all.filter(({ left }) => left > 100).length, 3);
  assert.ok(all.every(({ left }) => left !== 5));
  const gun = put(new Board('square', 200), 'gun', [60, 60]);
  assert.equal(gun.living, 36);
  for (const round of [1, 2, 3, 6]) {
    while (gun.age !== 30 * round) {
      gun.step();
      gun.age = (gun.age ?? 0) + 1;
    }
    assert.equal(gun.living, 36 + 5 * round);
  }
  assert.ok(meeting(false).every(places => places.length === 5));
  const both = meeting(true);
  assert.ok(both[MEETING - 1].length > 0 && both.slice(MEETING).every(places => !places.length));
});
test('il replicatore raddoppia, e una variazione lo distrugge', () => {
  const { rule } = FORMS.square.replicator;
  const begin = () => put(new Board('square', 80, 80, rule), 'replicator', [40, 40]);
  const first = begin();
  assert.equal(first.living, 12);
  const doubled = String(run(begin(), 12).cells);
  assert.equal(run(begin(), 12).living, 24);
  const near = new Set();
  first.cells.forEach((alive, i) => {
    if (alive) for (const one of [i, ...first.near.subarray(i * 8, i * 8 + 8)]) near.add(one);
  });
  for (const place of near) {
    const other = begin();
    other.set(place, !other.cells[place]);
    assert.notEqual(String(run(other, 12).cells), doubled);
  }
});
test('sul selciato nulla sta fermo, e le coppie sono tre quarti', () => {
  // Every arrangement of stones in a piece of three rows by four, on a wide board.
  const [wide, high] = [4, 3];
  for (let code = 1; code < 1 << (wide * high); code++) {
    const board = new Board('hexagon', 12);
    for (let i = 0; i < wide * high; i++)
      if ((code >> i) & 1) board.set(board.at(4 + (i % wide), 4 + Math.floor(i / wide)), true);
    assert.notEqual(board.step(), 0, String(code));
  }
  // The shapes left on eight boards, by the number of their stones. A pair opens at every other wave: stones that share
  // a neighbour belong to the same shape.
  let [pairs, others] = [0, 0];
  for (let seed = 1; seed <= 8; seed++) {
    const board = run(sown('hexagon', 100, 0.4, seed), 400);
    const seen = new Set();
    const around = i => board.near.subarray(i * 6, i * 6 + 6);
    board.cells.forEach((alive, i) => {
      if (!alive || seen.has(i)) return;
      const group = [i];
      seen.add(i);
      for (const one of group)
        for (const other of [...around(one)].flatMap(next => [next, ...around(next)]))
          if (board.cells[other] && !seen.has(other)) group.push(other) && seen.add(other);
      if (group.length === 2) pairs++;
      else others++;
    });
  }
  near(pairs / (pairs + others), 0.75, 0.12);
});
test('il giardino dell’Eden e la fila di quattro', () => {
  // Compared through logarithms: n² log(2²⁵ − 1) against (5n − 2)² log 2.
  const orphan = n => {
    const lost = -Math.log1p(-(2 ** -25)) / Math.LN2; // 25 minus the logarithm of 2²⁵ − 1
    return 20 * n - 4 < n * n * lost;
  };
  assert.ok(orphan(465163192) && !orphan(465163191));
  const board = new Board('square', 20);
  for (const x of [8, 9, 10, 11]) board.set(board.at(x, 10), true);
  board.step();
  assert.equal(board.living, 6);
  board.step();
  assert.equal(board.living, 6);
  assert.equal(board.step(), 0);
  says('465.163.192', 'una figura detta alveare');
});
