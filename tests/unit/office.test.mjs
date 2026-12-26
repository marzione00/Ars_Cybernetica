// The office of detectors, compared with the theory and with the rules that every service must respect.
import test from 'node:test';
import assert from 'node:assert/strict';
import { steady } from '../../site/assets/figures/memory/balance.mjs';
import { compile } from '../../site/assets/system/compile.mjs';
import { DUTY, MEMORY, TRIAL, inState, service } from '../../site/assets/system/office.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { run } from '../../site/assets/system/run.mjs';
import { randomStrings } from '../../site/assets/system/strings.mjs';
import { measure } from '../support/office.mjs';

const near = (a, b, error, text = '') =>
  assert.ok(Math.abs(a - b) <= error, `${text} ${a} ≠ ${b} ± ${error}`);

test('ogni rilevatore passa per la prova, e la memoria nasce da una scoperta', () => {
  for (let seed = 1; seed <= 30; seed++) {
    const random = generator(seed);
    const own = randomStrings(60, 16, random);
    const cards = randomStrings(8, 16, random).filter(card => !own.includes(card));
    const rules = { n: 40, r: 8, trial: 3, life: 10, threshold: 2, places: 4 };
    const { states, alarms, visits } = service(
      rules,
      { own, length: 16, copies: 0.5, renewal: 0.01, visits: [{ cards, rate: 0.5, copies: 4 }] },
      150,
      random,
    );
    assert.equal(states.length, 150);
    states.forEach((today, day) => {
      assert.equal(today.length, rules.n);
      assert.ok(inState(today, MEMORY) <= rules.places);
      if (!day) return;
      today.forEach((state, i) => {
        const before = states[day - 1][i];
        // From trial to duty after three days on trial, never before and never directly to memory.
        if (state === DUTY && before === TRIAL)
          for (let k = 1; k <= rules.trial; k++) assert.equal(states[day - k][i], TRIAL);
        if (state === MEMORY && before !== MEMORY) {
          assert.equal(before, DUTY);
          assert.ok(visits.some(visit => visit.day === day - 1 && visit.found && !visit.remembered));
        }
      });
    });
    for (const { day, place, own: wrong } of alarms) {
      assert.notEqual(states[day][place], TRIAL);
      if (wrong && day + 1 < states.length) assert.equal(states[day + 1][place], TRIAL);
    }
    for (const { found, remembered, copies } of visits) assert.ok(copies >= 1 && (found || !remembered));
  }
});
test('senza schede da riconoscere la quota in prova è T / (T + V)', () => {
  const { trial, mistakes } = measure({ r: 16 }, {}, { runs: 60 });
  near(trial, 4 / 18, 0.006);
  assert.ok(mistakes < 0.005);
});
test('la teoria dell’ufficio in regime prevede le simulazioni', () => {
  for (const rules of [{}, { trial: 1 }, { trial: 8 }, { life: 40 }, { threshold: 3 }]) {
    const [theory, seen] = [steady(rules), measure(rules, {}, { runs: 80 })];
    const about = JSON.stringify(rules);
    near(seen.trial, theory.trial, 0.012, about);
    near(seen.mistakes, theory.mistakes, 0.05 * theory.mistakes + 0.015, about);
  }
});
test('le funzioni rifiutano gli uffici impossibili', () => {
  const S = 'let S = strings(20, 16); let P = traffic(S, 0.5); let U = office(20, 8, 4, 14);';
  for (const text of [
    'let U = office(0, 8, 4, 14);',
    'let U = office(20, 8, 0, 14);',
    'let U = office(20, 8, 4, 0);',
    `${S} let O = memory(U, 21);`,
    `${S} let O = patience(U, 0);`,
    `${S} let Q = traffic(S, -1);`,
    `${S} let Q = renew(P, 2);`,
    `${S} let Q = visits(P, strings(4, 8), 1, 5);`,
    `${S} let Q = visits(P, without(S, S), 1, 5);`,
    `${S} let W = serve(U, P, 1);`,
    `${S} let W = serve(U, traffic(strings(20, 6), 1), 10);`,
    `${S} let W = serve(P, U, 10);`,
    `${S} show U + 1;`,
  ])
    assert.throws(() => run(compile(text)), { name: 'ProgramError' }, text);
});
