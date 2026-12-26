// The networks and the outbreaks, compared with the theory and with the rules that every course must respect.
import test from 'node:test';
import assert from 'node:assert/strict';
import { compile } from '../../site/assets/system/compile.mjs';
import { degree, grid, hubs, onward, rewired, shield, web } from '../../site/assets/system/network.mjs';
import { carrying, outbreak } from '../../site/assets/system/outbreak.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { run } from '../../site/assets/system/run.mjs';

const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);
const pairs = ({ links }) => links.map(([a, b]) => (a < b ? `${a} ${b}` : `${b} ${a}`));

test('le reti hanno i collegamenti dichiarati, senza ripetizioni', () => {
  const random = generator(4);
  const rows = grid(400);
  assert.equal(rows.links.length, 2 * 400 - 16 - 26);
  assert.equal(web(400, 4, random).links.length, 800);
  assert.equal(hubs(400, 2, random).links.length, 3 + 2 * (400 - 3));
  for (const network of [rows, web(300, 6, random), hubs(300, 3, random), rewired(rows, 0.5, random)]) {
    assert.equal(new Set(pairs(network)).size, network.links.length);
    assert.ok(network.links.every(([a, b]) => a !== b));
    near(
      degree(network),
      network.neighbours.reduce((sum, { length }) => sum + length, 0) / network.size,
      1e-9,
    );
  }
  assert.deepEqual(rewired(rows, 0, random).links, rows.links);
  assert.equal(rewired(rows, 1, random).links.length, rows.links.length);
});
test('la protezione comincia dalle macchine più collegate, quando è richiesto', () => {
  const network = hubs(400, 2, generator(1));
  const most = Math.max(...network.neighbours.map(({ length }) => length));
  const chosen = shield(network, 0.05, true, generator(2));
  assert.equal(chosen.shielded.size, 20);
  assert.ok([...chosen.shielded].some(i => network.neighbours[i].length === most));
  const least = Math.min(...[...chosen.shielded].map(i => network.neighbours[i].length));
  network.neighbours.forEach(({ length }, i) => assert.ok(chosen.shielded.has(i) || length <= least));
  assert.ok(onward(chosen) < onward(shield(network, 0.05, false, generator(2))));
  assert.equal(
    outbreak(shield(network, 1, false, generator(2)), 1, { spread: 1, find: 1 }, generator(3)).amount,
    0,
  );
});
test('ogni scheda viene da una vicina che la portava, e tutte vengono trovate', () => {
  for (const warn of [0, 1, 50])
    for (let seed = 1; seed <= 40; seed++) {
      const random = generator(seed);
      const network = shield(web(200, 5, random), 0.1, false, random);
      const course = outbreak(network, 2, { spread: 0.6, find: 0.3, warn }, random);
      const { struck, cleaned, from, end } = course;
      struck.forEach((t, i) => {
        if (t === Infinity) {
          assert.equal(cleaned[i], Infinity);
          return;
        }
        assert.ok(cleaned[i] >= t && cleaned[i] <= end && !network.shielded.has(i));
        const by = from[i];
        if (by < 0) assert.equal(t, 0);
        else assert.ok(network.neighbours[i].includes(by) && struck[by] <= t && t <= cleaned[by]);
      });
      assert.equal(carrying(course).at(-1)[1], 0);
    }
});
// Without a signal the mean incident is 1 / (1 − R); with an immediate one it is 1 + β / δ, however large R is.
test('la grandezza media di un incidente è quella calcolata nel capitolo', () => {
  const mean = (spread, warn, runs = 4000) => {
    const random = generator(11);
    const network = web(2000, 40, random);
    let sum = 0;
    for (let i = 0; i < runs; i++) sum += outbreak(network, 1, { spread, find: 1, warn }, random).amount;
    return sum / runs;
  };
  near(mean(0.0125, 0), 1 / (1 - (0.0125 / 1.0125) * 40), 0.15, 'senza segnale');
  near(mean(0.0375, 1e6), 1 + 0.0375 * 40, 0.12, 'segnale immediato');
});
test('le funzioni rifiutano le reti impossibili', () => {
  for (const text of [
    'let G = grid(3);',
    'let G = grid(5000);',
    'let G = web(40, 30);',
    'let G = hubs(40, 1.5);',
    'let G = rewire(grid(40), 2);',
    'let E = outbreak(grid(40), 41, 1, 1);',
    'let E = outbreak(grid(40), 1, 1, 0);',
    'let E = alarm(grid(40), 1, 1, 1, -1);',
    'show struck(grid(40));',
    'show degree(strings(4, 8));',
    'show grid(40) + 1;',
  ])
    assert.throws(() => run(compile(text)), { name: 'ProgramError' }, text);
});
