// The language and the calculations. The results are compared with those published, with theory, or with a slower and
// simpler way of doing the same thing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { compile } from '../../site/assets/system/compile.mjs';
import { FUNCTIONS } from '../../site/assets/system/functions.mjs';
import { equilibria, links, loops, parts } from '../../site/assets/system/loop.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { FRAMES, run, samples, summary } from '../../site/assets/system/run.mjs';
import {
  contiguous,
  equal,
  holes,
  matchProbability,
  randomStrings,
  written,
} from '../../site/assets/system/strings.mjs';
import { spectrum } from '../../site/assets/system/spectrum.mjs';
import { pieces } from '../../site/assets/system/words.mjs';
import { zeros } from '../../site/assets/machine/zeros.mjs';
import { near } from '../support/numbers.mjs';

const values = (text, options) => run(compile(text), options).shown.map(({ value }) => value);
const repeat = (program, options) => summary(samples(program, options));

test('le operazioni hanno le precedenze consuete', () => {
  assert.deepEqual(
    values('show 2 + 3 * 4; show 2 ^ 3 ^ 2; show -2 ^ 2; show (2 + 3) * 4; show 10 - 4 - 3;'),
    [14, 512, -4, 20, 3],
  );
  assert.deepEqual(
    values('show 1 < 2; show 2 <= 1; show 3 == 3; show 7 / 2; show min(2, 3) + max(2, 3);'),
    [1, 0, 1, 3.5, 5],
  );
});
test('i pezzi di un testo lo ricompongono per intero', () => {
  for (const text of ['param b = 2 in 0..4; // §', 'let S = set("01 10");\n\tx\' = .5e-3', '@#'])
    assert.equal(
      pieces(text)
        .map(piece => piece.text)
        .join(''),
      text,
    );
});
test('un errore dice la sua riga', () => {
  const wrong = [
    ['let a = 1\nlet b = 2;', 1],
    ["\nx' = 2;", 2],
    ['state x = 1;\nrun 3;', 1],
    ["state x = 1;\nx' = 1;", 1],
    ['let a = 1;\n\nlet a = 2;', 3],
    ['let q = foo(2);', 1],
    ['let a = strings(3, 8);\nshow a + 1;', 2],
    ['let a = seen(1, 2, 3);', 1],
    ['param a = 5 in 0..4;', 1],
    ['let a = ' + '('.repeat(100), 1],
    ['', 1],
    ["state x = 1;\nx' = x * x;\nrun 100;", 2],
    ['show 1 / 0;', 1],
    ["state x = 1;\nx' = size(strings(x, 8));\nrun 1;", 2],
    ['let S = strings(100, 8);\nlet D = mature(10, S, 2);', 2],
  ];
  for (const [text, line] of wrong)
    assert.throws(
      () => run(compile(text)),
      error => error.name === 'ProgramError' && error.line === line && error.message.length > 10,
      text,
    );
});
test('un testo senza misura si ferma con un messaggio', () => {
  const endless = [
    'let a = ' + '-'.repeat(15000) + '1;',
    'let a = ' + '1^'.repeat(15000) + '1;',
    'let a = ' + '1+'.repeat(15000) + '1;',
    'let S = strings(999999999, 32);',
    'let S = strings(10000, 32);' + 'show alike(S, strings(3000, 32), 30);'.repeat(150),
    'let S = strings(60, 16);' + 'let D = mature(400, S, 5);',
    "let S = strings(500, 16); state x = 1; x' = seen(S, S, 8); run 1;",
  ];
  for (const text of endless) {
    const from = performance.now();
    assert.throws(() => run(compile(text)), { name: 'ProgramError' }, text.slice(0, 40));
    assert.ok(performance.now() - from < 4000, text.slice(0, 40));
  }
});
test('nessun nome di funzione è usato due volte', async () => {
  const folder = new URL('../../site/assets/system/', import.meta.url);
  const files = readdirSync(folder).filter(name => name.endsWith('-functions.mjs'));
  const groups = await Promise.all(files.map(name => import(new URL(name, folder).href)));
  const names = groups.flatMap(group => Object.values(group).flatMap(one => Object.keys(one)));
  assert.ok(files.length > 9);
  assert.deepEqual(
    names.filter((name, i) => names.indexOf(name) !== i),
    [],
  );
});
test('ogni funzione ha un esempio che si può eseguire', () => {
  const needed =
    'let S = strings(60, 16); let T = strings(9, 16); let X = strings(9, 16); let D = mature(50, S, 8); let x = 2; let y = 3; let G = grid(40); let E = outbreak(G, 1, 1, 1); let U = office(20, 8, 2, 5); let P = visits(traffic(S, 0.5), X, 1, 5); let W = serve(U, P, 20); let M = set("1100001111111111"); let A = species(1, 24, 8); let B = species(2, 24, 3); let R = race(A, B, 2, 30); let H = homeostat(4, 2, 1, 60); let L = lamps(30, 2, 0.5, 60); let Z = worlds(40, 20, 15, 0); let V = life(20, 0.4, 200, 0.02); let F = flocks(20, 10, 0.3, 40, 0.4); let I = islets(30, 0.3, 0.1, 0); let K = webs(9, 0.5, 0.3, 0); let Q = pursuit(30, 2, 3, 0.7); let N = settling(60, 0.03, 0.05); let O = orders(6, 0.8);';
  for (const [name, { example, does }] of Object.entries(FUNCTIONS)) {
    assert.ok(does.length > 3 && example.startsWith(name + '('), name);
    const text = example.replace(', 27)', ', 9)');
    // What was a moment ago is asked by an equation, about one of its states; its mean at the end.
    const special = {
      past: `state x = 1; x' = -${text}; run 2; show x;`,
      mean: `state x = 1; x' = -x; run 2; show ${text};`,
    };
    const program = special[name] ?? `${needed} show ${text};`;
    assert.ok(Number.isFinite(values(program)[0]), example);
  }
});
test('lo stesso seme dà gli stessi numeri, e i bit sono equilibrati', () => {
  const text = 'let S = strings(50, 16); show seen(S, strings(200, 16), 7);';
  assert.deepEqual(values(text), values(text));
  assert.notDeepEqual(values(text), values(text, { seed: 2 }));
  const random = generator(5);
  const ones = new Array(32).fill(0);
  for (let i = 0; i < 4000; i++)
    for (const [k, bit] of [...written(random.bits(), 32)].entries()) ones[k] += bit === '1';
  for (const count of ones) near(count / 4000, 0.5, 0.035);
});
test('i due confronti fra stringhe sono quelli delle definizioni', () => {
  const random = generator(3);
  for (const length of [8, 16, 31, 32])
    for (let i = 0; i < 300; i++) {
      const [a, b] = randomStrings(2, length, random);
      const same = [...written(a, length)].map((bit, k) => bit === written(b, length)[k]);
      const longest = Math.max(
        ...same
          .map(yes => (yes ? '1' : '0'))
          .join('')
          .split('0')
          .map(run => run.length),
      );
      assert.equal(equal(a, b, length), same.filter(Boolean).length);
      for (const r of [1, 3, 5, length]) assert.equal(contiguous(a, b, length, r), longest >= r);
    }
});
test('la probabilità di riconoscimento è quella che si ottiene contando tutte le coppie', () => {
  for (const r of [2, 3, 5]) {
    let count = 0;
    for (let x = 0; x < 2 ** 10; x++) if (contiguous(x, 0, 10, r)) count++;
    near(matchProbability(10, r), count / 2 ** 10, 1e-12);
  }
  // The formula of Percus is exact when r is at least half the length: 5/256 in the chapter.
  near(matchProbability(16, 8), 5 / 256, 1e-12);
  // Forrest and others (1994): with l = 32 and r = 8, 46 detectors have a reliability of 90.6%.
  near(1 - (1 - matchProbability(32, 8)) ** 46, 0.906, 0.001);
});
test('i candidati per 46 rilevatori con 128 stringhe sono quelli dell’articolo del 1994', () => {
  const [{ mean }] = repeat(compile('let S = strings(128, 32); show tries(mature(46, S, 8));'), {
    times: 40,
  });
  // Theory in the article 34,915, experiment 33,561.
  near(mean, 34000, 3500);
});
test('nessun rilevatore riconosce il proprio, e le lacune sono quelle trovate per esaurimento', () => {
  assert.equal(values('let S = strings(80, 16); show seen(mature(300, S, 8), S, 8);')[0], 0);
  for (const seed of [1, 2, 3]) {
    const [length, r] = [9, 4];
    const self = randomStrings(12, length, generator(seed));
    const all = Array.from({ length: 2 ** length }, (_, i) => i);
    const allowed = all.filter(d => !self.some(s => contiguous(d, s, length, r)));
    const slow = all.filter(x => !self.includes(x) && !allowed.some(d => contiguous(d, x, length, r)));
    assert.deepEqual(holes(self, length, r), slow);
  }
});
test('Darwin I riconosce la quota di stimoli prevista dalla teoria', () => {
  const [found, hits] = repeat(
    compile(
      'let D = strings(10000, 32); let X = strings(400, 32); show alike(D, X, 27); show hits(D, X, 27);',
    ),
    { times: 20 },
  );
  near(found.mean, 0.432, 0.02); // Edelman, table 2: 44%
  near(hits.mean, 0.565, 0.04); // Edelman, table 2: 0.57
});
test('le equazioni hanno le soluzioni note', () => {
  const last = (text, name) => run(compile(text)).frames.at(-1).values.get(name);
  near(last("state x = 1; x' = -x; run 3;", 'x'), Math.exp(-3), 1e-9);
  near(last("state x = 0.1; x' = x * (1 - x); run 5;", 'x'), 1 / (1 + 9 * Math.exp(-5)), 1e-9);
  near(last("state x = 1; state y = 0; x' = -y; y' = x; run 6.283185307179586;", 'x'), 1, 1e-9);
  near(last("state x = 0; x' = t; run 4;", 'x'), 8, 1e-9);
  assert.equal(run(compile("state x = 1; x' = -x; run 3;")).frames.length, FRAMES + 1);
});
// Nicolis and Prigogine, equation 6.5: three equilibria between b = 1 and b = 3.025 with θ = 0.1.
test('gli equilibri della risposta immunitaria sono quelli calcolati a mano', () => {
  const program = b =>
    compile(`param b = ${b} in 0..4; state x = 1; x' = (1 - 0.1 * x) * x - b * x / (1 + x); run 1;`);
  const found = b => {
    const system = program(b);
    return equilibria(system, run(system).frames[0].values, 'x', 0, 12);
  };
  const three = found(2);
  assert.deepEqual(
    three.map(({ stable }) => stable),
    [true, false, true],
  );
  // The positive ones solve 0.1 x² − 0.9 x + (b − 1) = 0.
  near(three[1].x, (0.9 - Math.sqrt(0.41)) / 0.2, 1e-6);
  near(three[2].x, (0.9 + Math.sqrt(0.41)) / 0.2, 1e-6);
  assert.equal(found(3.1).length, 1);
});
test('il diagramma causale ha i segni delle derivate', () => {
  const program = compile("state x = 1; state y = 1; let z = 2 * y; x' = x - z; y' = x; run 1;");
  assert.deepEqual(
    parts(program).map(({ name }) => name),
    ['x', 'y', 'z'],
  );
  const list = links(program, run(program).frames[0].values);
  const sign = (from, to) => Math.sign(list.find(link => link.from === from && link.to === to)?.slope ?? 0);
  assert.deepEqual(
    [sign('x', 'x'), sign('z', 'x'), sign('y', 'z'), sign('x', 'y'), sign('y', 'x')],
    [1, -1, 1, 1, 0],
  );
  const closed = loops(list).found.map(({ path, sign: one }) => [path.toSorted().join(' '), one]);
  assert.deepEqual(closed.sort(), [
    ['x y z', -1],
    ['x', 1],
  ]);
});
test('un sistema in ritardo oscilla oltre la soglia, e i valori passati sono quelli della soluzione esatta', () => {
  // x' = -past(x, 1) with x = 1 before the start is 1 - t in the first unit of time, 1 - t + (t - 1)²/2 in the second.
  const decay = run(compile("state x = 1; x' = -past(x, 1); run 2;")).frames;
  for (const { t, values: at } of decay)
    near(at.get('x'), 1 - t + Math.max(0, t - 1) ** 2 / 2, 2e-3, `t = ${t}`);
  // Hutchinson's equation leaves its equilibrium when r times the delay is greater than half of pi.
  const swing = r => {
    const { frames } = run(compile(`state N = 0.5; N' = ${r} * N * (1 - past(N, 1)); run 300;`));
    const late = frames.filter(({ t }) => t > 270).map(({ values: at }) => at.get('N'));
    return Math.max(...late) - Math.min(...late);
  };
  assert.ok(swing(1.5) < 0.01);
  assert.ok(swing(1.65) > 0.5);
  assert.throws(() => run(compile("state x = 1; x' = past(x, -1); run 1;")), /negativo/);
  assert.throws(() => compile("state x = 1; x' = past(x, x); run 1;"), /non può cambiare nel tempo/);
  assert.throws(() => compile("param y = 2; state x = 1; x' = past(y, 1); run 1;"), /past si usa così/);
});
test('i branchi scompaiono come prevede il calcolo dei processi di ramificazione', () => {
  // Without good and bad years and with much room, a line of Poisson births of mean m vanishes with the probability q
  // that solves q = exp(m (q - 1)); ten lines vanish with q to the tenth.
  const m = Math.exp(0.2);
  let q = 0;
  for (let i = 0; i < 2000; i++) q = Math.exp(m * (q - 1));
  const text = 'show vanished(flocks(300, 3, 0.2, 10000, 0));';
  near(repeat(compile(text), { times: 40 })[0].mean, q ** 3, 0.015);
  // With as many births as deaths and no accidents, the mean of all the flocks does not change.
  const still = values('let F = flocks(300, 200, 0, 10000, 0); show heads(F) * (1 - vanished(F));');
  near(still[0], 200, 25);
});
test('un arcipelago si popola quanto prevede Levins, e il posto perduto conta più della propria quota', () => {
  const share = lost =>
    repeat(compile(`show peopled(islets(300, 0.6, 0.1, ${lost}));`), { times: 20 })[0].mean;
  near(share(0), 1 - 1 / 6, 0.02);
  near(share(0.4), 0.6 - 1 / 6, 0.02);
  assert.ok(share(0.9) < 0.01);
});
test('la media di uno stato è quella dell’ultima parte del suo corso', () => {
  // Over a whole turn the mean of a cosine is zero, over half a turn it is not; beyond the beginning nothing is added.
  const turn = "state x = 1; state y = 0; x' = y; y' = -x; run 12.566370614;";
  near(values(`${turn} show mean(x, 6.283185307);`)[0], 0, 1e-6);
  near(values(`${turn} show mean(y, 3.1415926535);`)[0], 2 / Math.PI, 1e-5);
  near(values("state x = 0; x' = 1; run 10; show mean(x, 1000);")[0], 5, 1e-9);
  near(values("state x = 0; x' = 1; run 10; show mean(x, 0);")[0], 10, 1e-9);
  assert.throws(() => compile("state x = 1; x' = mean(x, 2); run 1;"), /soltanto in show/);
});
test('gli autovalori sono quelli delle matrici di cui si conoscono, e conservano la traccia', () => {
  const sorted = list => list.map(([a, b]) => [a, b]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const same = (matrix, expected) =>
    sorted(spectrum(matrix)).forEach((value, i) => value.forEach((v, k) => near(v, expected[i][k], 1e-9)));
  same(
    [
      [0, 1],
      [-1, 0],
    ],
    [
      [0, -1],
      [0, 1],
    ],
  );
  same(
    [
      [2, 0, 0],
      [0, 3, 4],
      [0, 4, 9],
    ],
    [
      [1, 0],
      [2, 0],
      [11, 0],
    ],
  );
  same(
    [
      [0, 0, 1],
      [1, 0, 0],
      [0, 1, 0],
    ],
    [
      [-0.5, -Math.sqrt(0.75)],
      [-0.5, Math.sqrt(0.75)],
      [1, 0],
    ],
  );
  const random = generator(8);
  for (let n = 1; n <= 30; n++) {
    const matrix = Array.from({ length: n }, () => Array.from({ length: n }, () => random.share() - 0.5));
    const found = spectrum(matrix);
    const trace = matrix.reduce((sum, row, i) => sum + row[i], 0);
    const squares = matrix.reduce(
      (sum, row, i) => sum + row.reduce((all, value, j) => all + value * matrix[j][i], 0),
      0,
    );
    assert.equal(found.length, n);
    near(
      found.reduce((sum, [a]) => sum + a, 0),
      trace,
      1e-9,
    );
    near(
      found.reduce((sum, [a, b]) => sum + a * a - b * b, 0),
      squares,
      1e-9,
    );
  }
});
test('le comunità casuali perdono la stabilità dove prevede May, e quelle di prede e predatori più tardi', () => {
  // With 40 species and half of the links the border is a strength of 1 / √20; for prey and predators it is wider.
  const share = (strength, hunts) =>
    repeat(compile(`show steady(webs(40, 0.5, ${strength}, ${hunts}));`), { times: 4 })[0].mean;
  const border = 1 / Math.sqrt(20);
  assert.ok(share(0.7 * border, 0) > 0.97 && share(1.4 * border, 0) < 0.03);
  assert.ok(share(2 * border, 1) > 0.95 && share(4.5 * border, 1) < 0.05);
});
test('un inseguimento dura quando i posti sono molti, e finisce presto quando sono pochi', () => {
  const weeks = n => repeat(compile(`show lasting(pursuit(${n}, 2, 3, 0.7));`), { times: 20 })[0].mean;
  assert.ok(weeks(10) < 15 && weeks(200) === 200);
  // Where the prey are never used up the predators stay where they have arrived.
  assert.equal(values('show lasting(pursuit(10, 5, 20, 0));')[0], 200);
});
test('un’isola si ferma dove gli arrivi pareggiano le scomparse', () => {
  const mean = (reach, loss) =>
    repeat(compile(`show richness(settling(100, ${reach}, ${loss}));`), { times: 30 })[0].mean;
  for (const [reach, loss] of [
    [0.05, 0.05],
    [0.1, 0.4],
    [0.3, 0.1],
  ])
    near(mean(reach, loss), (100 * reach) / (reach + loss), 1.5);
  // Without arrivals nobody is there; without losses, sooner or later, everybody.
  assert.equal(mean(0, 0.1), 0);
  assert.equal(mean(0.5, 0), 100);
});
test('l’ordine degli arrivi conta soltanto quando la concorrenza è forte', () => {
  const ends = (size, strength) =>
    repeat(compile(`let O = orders(${size}, ${strength}); show outcomes(O); show company(O);`), {
      times: 10,
    });
  const [one, all] = ends(6, 0);
  assert.deepEqual([one.most, all.least], [1, 6]);
  // Two species that harm one another more than themselves: the first to arrive stays alone.
  const [two, alone] = ends(2, 3);
  assert.deepEqual([two.least, two.most, alone.mean], [2, 2, 1]);
});
test('le linee a velocità nulla passano dove la funzione è zero', () => {
  const circle = zeros(
    (x, y) => x * x + y * y - 4,
    [
      [-3, 3],
      [-3, 3],
    ],
  );
  assert.equal(circle.length, 1);
  assert.ok(circle[0].length > 50);
  for (const [x, y] of circle.flat()) near(Math.hypot(x, y), 2, 0.01);
  // A rate that is zero along the whole border does not draw the border.
  assert.equal(
    zeros(
      (x, y) => x * (1 + y),
      [
        [0, 1],
        [0, 1],
      ],
    ).length,
    0,
  );
});
