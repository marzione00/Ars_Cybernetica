// The duel: its rules, and matches without readers that say whether it is fair and whether skill counts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SKILLS, choose } from '../../site/assets/duel/rivals.mjs';
import * as rules from '../../site/assets/duel/rules.mjs';
import { generator } from '../../site/assets/system/random.mjs';

/** A pavement with stones at some points: { '0,0': 1, … }. */
const pavement = stones => Uint8Array.from(rules.POINTS, point => stones[String(point)] ?? 0);
/** The stones of a pavement, in the same form. */
const stonesOf = list =>
  Object.fromEntries(rules.POINTS.map((point, i) => [String(point), list[i]]).filter(([, one]) => one));
function match(seed, skills) {
  const random = generator(seed * 7 + 1);
  let now = rules.begun(seed);
  while (!now.over)
    now = rules.closing(now)
      ? rules.left(now)
      : rules.played(now, choose(now, skills[now.player - 1], random));
  return now;
}

test('un sasso nasce del colore che ha la maggioranza fra i tre genitori', () => {
  const next = stonesOf(rules.grown(pavement({ '-1,0': 1, '0,0': 1, '1,0': 2 })));
  assert.deepEqual(next, { '0,-1': 1, '0,0': 1, '0,1': 1 });
  const other = stonesOf(rules.grown(pavement({ '-1,0': 2, '0,0': 1, '1,0': 2 })));
  assert.deepEqual(other, { '0,-1': 2, '0,0': 1, '0,1': 2 });
});
test('i due inizi sono uguali dopo mezzo giro', () => {
  for (let seed = 1; seed < 60; seed++) {
    const start = stonesOf(rules.begun(seed).stones);
    for (const [point, player] of Object.entries(start)) {
      const [x, y] = point.split(',').map(Number);
      assert.equal(start[String([-x, -y])], rules.other(player));
    }
  }
});
test('non si posa più del consentito, né sopra un altro sasso', () => {
  const start = rules.begun(3);
  const taken = start.stones.findIndex(one => one === 2);
  const free = [...start.stones.keys()].filter(i => rules.free(start, i));
  const same = rules.played(start, [taken]);
  assert.deepEqual(same.stones, rules.played(start, []).stones);
  assert.deepEqual(
    rules.played(start, free.slice(0, 5)).stones,
    rules.played(start, free.slice(0, 2)).stones,
  );
  const last = { ...start, move: 2 * rules.TURNS - 1 };
  assert.equal(rules.allowed(last), 1);
  assert.deepEqual(rules.played(last, free.slice(0, 2)).stones, rules.played(last, free.slice(0, 1)).stones);
});
test('una partita finisce dopo venti mosse e dieci generazioni, o quando un colore scompare', () => {
  for (let seed = 1; seed <= 20; seed++) {
    const end = match(seed, ['careless', 'careless']);
    const both = [1, 2].every(player => rules.countOf(end.stones, player));
    if (both) assert.deepEqual([end.move, end.coda], [2 * rules.TURNS, rules.CODA]);
    else assert.notEqual(rules.winner(end), 0 === rules.countOf(end.stones, 1) ? 1 : 2);
    assert.equal(end.history.length, end.move + end.coda + 1);
  }
});
test('chi vede più mosse vince più spesso, e cominciare non decide', () => {
  const wins = (skills, many) => {
    const list = Array.from({ length: many }, (_, i) => rules.winner(match(i + 1, skills)));
    return [1, 2].map(player => list.filter(one => one === player).length);
  };
  const [careless, keen] = wins(['careless', 'keen'], 24);
  assert.ok(keen > 17 && careless < 7, `${careless} ${keen}`);
  const [first, second] = wins(['keen', 'keen'], 40);
  assert.ok(Math.min(first, second) >= 11, `${first} ${second}`);
  assert.deepEqual(Object.keys(SKILLS), ['careless', 'keen', 'farsighted']);
});
