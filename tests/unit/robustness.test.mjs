// What comes from outside, a program or a link, must never stop the page or give a value without sense. Here the
// programs are hostile, or made at random: each one either gives numbers or is refused with a message and a line.
import test from 'node:test';
import assert from 'node:assert/strict';
import { markdownMarkup } from '../../site/assets/common/markdown.mjs';
import { axes, room } from '../../site/assets/machine/axes.mjs';
import { garden, isGarden } from '../../site/assets/machine/garden.mjs';
import { isLamps, lamps } from '../../site/assets/machine/lamps.mjs';
import { archipelago, isArchipelago } from '../../site/assets/machine/archipelago.mjs';
import { flocks, isFlocks } from '../../site/assets/machine/flocks.mjs';
import { isRoll, roll } from '../../site/assets/machine/roll.mjs';
import { isWebs, webs } from '../../site/assets/machine/webs.mjs';
import { isWorlds, worlds } from '../../site/assets/machine/worlds.mjs';
import { isNetwork, map } from '../../site/assets/machine/map.mjs';
import { isService, office } from '../../site/assets/machine/office.mjs';
import { isSearch, needles } from '../../site/assets/machine/needles.mjs';
import { isRace, race } from '../../site/assets/machine/race.mjs';
import { phase } from '../../site/assets/machine/phase.mjs';
import { ring } from '../../site/assets/machine/ring.mjs';
import { stepsOf } from '../../site/assets/machine/steps.mjs';
import { story } from '../../site/assets/machine/story.mjs';
import { time } from '../../site/assets/machine/time.mjs';
import { Budget, WORK } from '../../site/assets/system/budget.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { FUNCTIONS } from '../../site/assets/system/functions.mjs';
import { links, loops } from '../../site/assets/system/loop.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { run, samples } from '../../site/assets/system/run.mjs';
import { check } from '../../site/assets/chapters/check.mjs';
import { prepare } from '../../tools/dom.mjs';

prepare('it');
const PATIENCE = 15e6; // microseconds of work, about four times what the slowest one needs: a busy machine changes nothing
const worked = () => process.cpuUsage().user;
/** Runs what is given and says how it ended: its value, or the error of the program. Any other error is a defect. */
function outcome(work, about) {
  const from = worked();
  let result;
  try {
    result = { value: work() };
  } catch (error) {
    assert.equal(error.name, 'ProgramError', `${about}\n${error.stack}`);
    assert.ok(error.line >= 1 && error.message.length > 10, about);
    result = { error };
  }
  assert.ok(worked() - from < PATIENCE, `troppo lento: ${about}`);
  return result;
}
const refused = (text, message) => {
  const { error } = outcome(() => run(compile(text)), text.slice(0, 60));
  assert.match(error?.message ?? 'accettato', message, text.slice(0, 60));
};

test('i nomi degli oggetti di JavaScript sono nomi come gli altri', () => {
  for (const name of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'valueOf', 'prototype']) {
    const program = compile(`param ${name} = 2 in 0..4; let x = ${name} + 1; show x;`);
    const value = params => run(program, { params }).shown[0].value;
    assert.equal(value(new Map()), 3, name);
    assert.equal(value(new Map([[name, 4]])), 5, name);
  }
  assert.equal({}.polluted, undefined);
});
test('i numeri scritti hanno una misura', () => {
  refused('param a = 1e999; show a;', /troppo grande/);
  refused('show 1e13;', /troppo grande/);
  refused('param a = 1 in 0..1e300; show a;', /troppo grande/);
  refused('param a = 1 in 1..1.0000000000000002; show a;', /troppo stretto/);
  refused('show 1e12 ^ 99;', /numero finito/);
  refused("state x = 1; let S = strings(4, 8); x' = S; run 1;", /richiede numeri/);
});
test('gli assi hanno poche tacche con qualunque intervallo', () => {
  const spans = [
    [0, 1],
    [1, 1 + 2 ** -52],
    [1e16, 1e16 + 2],
    [-1e12, 1e12],
    [9e11, 9e11 + 1e-3],
    [0, 1e-300],
    [3, 3],
  ];
  for (const span of spans) assert.ok(axes(span, span).node.length < 60, String(span));
  for (const value of [0, 1, 1e-15, 9e11, -9e11]) {
    const [least, most] = room([value, value]);
    assert.ok(most > least && Number.isFinite(least) && Number.isFinite(most), String(value));
  }
});
test('la ricerca degli anelli finisce anche in un diagramma dove tutto agisce su tutto', () => {
  const names = Array.from({ length: 20 }, (_, i) => `x${i}`);
  const text = `${names.map(name => `state ${name} = 1;`).join('')}${names
    .map(name => `${name}' = ${names.join(' + ')};`)
    .join('')}run 0.001;`;
  const program = compile(text);
  const list = links(program, run(program).frames[0].values);
  assert.equal(list.length, 400);
  const { value } = outcome(() => loops(list), 'venti stati');
  assert.equal(value.all, false);
  assert.ok(value.found.length > 20);
});
test('ogni lavoro ha un costo, e oltre il limite il programma si ferma', () => {
  const states = Array.from({ length: 60 }, (_, i) => `x${i}`);
  const heavy = [
    'show size(flip(strings(10000, 32), 31));'.repeat(190),
    `let D = strings(1, 32); let X = strings(10000, 32);${'show seen(D, X, 8) + seen(D, X, 9);'.repeat(180)}`,
    `let S = strings(10000, 32); let T = strings(10000, 32);${'show size(without(S, T));'.repeat(190)}`,
    `let S = strings(200, 16);${'show size(holes(S, 8)) + size(holes(S, 9));'.repeat(150)}`,
    `${states.map(name => `state ${name} = 1;`).join('')}${states
      .map(name => `${name}' = ${states.slice(0, 25).join(' - ')};`)
      .join('')}run 1;`,
  ];
  for (const text of heavy) refused(text, /troppi calcoli/);
  refused(
    `${'let G = web(2000, 40);'.replace('G', 'G0')}${Array.from({ length: 150 }, (_, i) => `let E${i} = outbreak(G0, 1, 9, 1);`).join('')}`,
    /troppi calcoli/,
  );
  refused(
    'let S = strings(200, 16); let W = serve(office(1000, 8, 4, 14), traffic(S, 1), 2000);',
    /troppi calcoli/,
  );
  refused(
    'let S = strings(2, 16); let P = visits(traffic(S, 1), S, 20, 1000); let W = serve(office(1, 8, 4, 14), P, 2000);',
    /troppi calcoli/,
  );
  refused(
    'let A = species(8, 24, 10); show fitness(race(A, A, 4, 5000), 1);'.replace(
      ';',
      `;${'show settled(race(A, A, 4, 5000));'.repeat(3)}`,
    ),
    /troppi calcoli/,
  );
  refused(`${'show size(versions(set("1111111111111111"), 8));'.repeat(20)}`, /troppi calcoli/);
  refused('show size(versions(set("11111111111111111"), 8));', /numero intero fra 0 e 16/);
  refused('show size(versions(set("1111111111111111"), 9));', /sarebbero troppe/);
  refused(`${'show still(lamps(400, 8, 0.5, 1000));'.repeat(20)}`, /troppi calcoli/);
  refused(`${'show quiet(life(100, 0.4, 3000, 0));'.repeat(30)}`, /troppi calcoli/);
  refused(`${'show lived(worlds(300, 9, 9, 0));'.repeat(40)}`, /troppi calcoli/);
  refused(`${'show vanished(flocks(300, 9, 0, 9, 0));'.repeat(40)}`, /troppi calcoli/);
  refused(`${'show peopled(islets(300, 1, 1, 0));'.repeat(80)}`, /troppi calcoli/);
  refused(`${'show lasting(pursuit(300, 1, 1, 1));'.repeat(80)}`, /troppi calcoli/);
  refused(`${'show steady(webs(60, 1, 1, 0));'.repeat(9)}`, /troppi calcoli/);
  refused(`${'show jumps(homeostat(12, 2, 1, 5000));'.repeat(3)}`, /troppi calcoli/);
  refused('show size(strings(4, 8)) + degree(web(2000, 2000));', /compreso fra/);
  refused(`${'/*'.repeat(100000)}`, /troppo lungo/);
  refused('show 1;'.repeat(700000), /troppo lungo/);
  const once = compile('let S = strings(4000, 32); show seen(S, S, 20);');
  assert.ok(run(once).shown.length);
  assert.match(outcome(() => samples(once, { times: 30 }), 'ripetizioni').error.message, /troppi calcoli/);
  assert.throws(() => new Budget(WORK).spend(WORK + 1, 3), { name: 'ProgramError', line: 3 });
});
test('la verifica di un esercizio respinge i testi senza misura', () => {
  const exercise = { solution: 'show 1;', compare: 'valori' };
  assert.equal(check('show 1;', exercise).passed, true);
  for (const text of ['/*'.repeat(100000), 'show 1e999;', '', 'show 2;', 'let a = 1;'])
    assert.equal(outcome(() => check(text, exercise), text.slice(0, 30)).value.passed, false);
});

const NAMES = ['x', 'y', 'S', 'D', 'G', 'E', 'U', 'P', 'W', 'A', 'R', 'a', 't', 'pi', 'constructor'];
/** Programs made at random with the words of the language: some are right, most are wrong in unexpected places. */
function invent(random) {
  const pick = list => list[random.below(list.length)];
  const number = () => pick(['0', '1', '2', '3', '8', '16', '0.5', '40', '1e3', '-1', '1e12']);
  const expression = depth => {
    if (depth <= 0 || random.below(3) === 0) return pick([number(), pick(NAMES)]);
    const inside = () => expression(depth - 1);
    const [name, { takes }] = pick(Object.entries(FUNCTIONS));
    return pick([
      () => `${inside()} ${pick(['+', '-', '*', '/', '^', '<', '=='])} ${inside()}`,
      () => `(${inside()})`,
      () => `-${inside()}`,
      () => (takes === 't+' ? 'set("0110", "1011")' : `${name}(${[...takes].map(inside).join(', ')})`),
    ])();
  };
  const statements = [
    () => `param ${pick(NAMES)} = ${number()};`,
    () => `param "p" ${pick(NAMES)} = ${number()} in ${number()}..${number()};`,
    () => `let ${pick(NAMES)} = ${expression(3)};`,
    () => `state ${pick(NAMES)} = ${expression(1)};`,
    () => `x' = ${expression(3)};`,
    () => `run ${number()};`,
    () => `show ${expression(3)};`,
  ];
  const right = [
    'let S = strings(20, 8);',
    'let D = strings(9, 8); let S = strings(20, 8);',
    'let G = grid(30); let E = outbreak(G, 1, 1, 0.5);',
    `let G = web(40, 4); let E = alarm(G, ${number()}, ${number()}, ${number()}, ${number()});`,
    `let S = strings(20, 8); let U = memory(patience(office(${number()}, 6, 2, 5), ${number()}), 2); let P = visits(renew(traffic(S, ${number()}), 0.1), S, ${number()}, 3); let W = serve(U, P, 30);`,
    `let A = species(${number()}, 8, 2); let R = race(A, species(2, 8, ${number()}), ${number()}, 40);`,
    `let S = lamps(20, ${number()}, 0.5, 40);`,
    `let S = worlds(8, ${number()}, 9, ${number()});`,
    `let S = life(12, ${number()}, 40, ${number()});`,
    `let S = hexlife(12, ${number()}, 40, ${number()});`,
    `let S = homeostat(${number()}, 2, 1, 40);`,
    `let S = flocks(9, ${number()}, 0.3, ${number()}, 0.4);`,
    `let S = islets(9, ${number()}, ${number()}, 0.2);`,
    `let S = pursuit(9, ${number()}, ${number()}, 0.7);`,
    `let S = webs(9, 0.5, ${number()}, 0.5);`,
    `let S = settling(9, ${number()}, ${number()});`,
    `let S = orders(4, ${number()});`,
    `state x = ${number()}; x' = x * (1 - past(x, ${number()})); run ${number()};`,
    `let M = set("1100001111"); let S = versions(M, ${number()});`,
    `state x = ${number()}; x' = ${expression(3)}; run 2;`,
    `param a = 2; state x = 1; state y = 0.5; x' = y ${pick(['*', '/'])} (x - a); y' = ${expression(2)}; run 3;`,
    '',
  ];
  return pick(right) + Array.from({ length: 1 + random.below(5) }, () => pick(statements)()).join('\n');
}
/** Every sentence and every drawing of a program that has run. */
function look(program, result, about) {
  const work = { program, result };
  for (const step of stepsOf(program, result)) {
    const views = [
      ...(result.names.length ? [time, phase, ring] : []),
      ...(result.drawn.some(({ value }) => isNetwork(value)) ? [map] : []),
      ...(result.drawn.some(({ value }) => isService(value)) ? [office] : []),
      ...(result.drawn.some(({ value }) => isRace(value)) ? [race] : []),
      ...(result.drawn.some(({ value }) => isSearch(value)) ? [needles] : []),
      ...(result.drawn.some(({ value }) => isLamps(value)) ? [lamps] : []),
      ...(result.drawn.some(({ value }) => isWorlds(value)) ? [worlds] : []),
      ...(result.drawn.some(({ value }) => isGarden(value)) ? [garden] : []),
      ...(result.drawn.some(({ value }) => isFlocks(value)) ? [flocks] : []),
      ...(result.drawn.some(({ value }) => isArchipelago(value)) ? [archipelago] : []),
      ...(result.drawn.some(({ value }) => isWebs(value)) ? [webs] : []),
      ...(result.drawn.some(({ value }) => isRoll(value)) ? [roll] : []),
    ];
    const drawings = views.map(view => {
      const { node, update } = view(step, work);
      update(0.5);
      return node.toString();
    });
    assert.doesNotMatch([story(step, work), ...drawings].join(), /NaN|undefined|Infinity/, about);
  }
}
test('dodicimila programmi casuali danno numeri e disegni, oppure un messaggio con la riga', () => {
  const random = generator(2026);
  let accepted = 0;
  for (let i = 0; i < 12000; i++) {
    const text = invent(random);
    const { value } = outcome(() => {
      const program = compile(text);
      return { program, result: run(program) };
    }, text);
    if (!value) continue;
    accepted++;
    for (const { value: shown } of value.result.shown) assert.ok(Number.isFinite(shown), text);
    look(value.program, value.result, text);
  }
  // Without right programs among them the test would say nothing.
  assert.ok(accepted > 400, `accettati ${accepted}`);
});
test('ventimila testi casuali di Markdown danno soltanto gli elementi previsti', () => {
  const PIECES =
    '\n|\n\n|- |> |```|`|**|*|_|| a | b ||\n||---|---||---|$|$$|\\[|\\]|\\frac|\\left|{|}|^|x|<b>|<img src=x onerror=1>|&|"|\'|<!-- -->|[t](javascript:1)|<https://a.b>|\\text{<i>}'
      .split('|')
      .map(piece => piece || '|');
  const allowed =
    /^(?:p|span|h[2-6]|strong|em|br|hr|ul|ol|li|blockquote|pre|code|table|thead|tbody|tr|t[hd]|math|m[a-z]+)$/;
  const random = generator(7);
  for (let i = 0; i < 20000; i++) {
    const text = Array.from({ length: 1 + random.below(20) }, () => PIECES[random.below(PIECES.length)]);
    const markup = markdownMarkup(text.join(''));
    for (const [, name, attributes] of markup.matchAll(/<\/?([^\s/>]*)([^>]*)>/g)) {
      assert.match(name, allowed, text.join(''));
      assert.doesNotMatch(attributes, /\bon\w+=|src=|href=/, text.join(''));
    }
  }
});
test('una formula resta accanto alla parentesi e alla punteggiatura che la toccano', () => {
  const inside = tex => markdownMarkup(`$${tex}$`).replace(/^<p>|<\/p>$/g, '');
  const x = inside('x');
  const kept = text => `<span class="unbroken">${text}</span>`;
  for (const [source, markup] of [
    ['vale $x$.', `vale ${kept(x + '.')}`],
    ['il peso ($x$), poi', `il peso ${kept(`(${x}),`)} poi`],
    ['($x$ e $x$)', `${kept('(' + x)} e ${kept(x + ')')}`],
    ['da $x$ a', `da ${x} a`],
    ['$x$,_y_', `${x},<em>y</em>`],
  ])
    assert.equal(markdownMarkup(source), `<p>${markup}</p>`);
});
