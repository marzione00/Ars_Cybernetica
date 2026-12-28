// «Laboratorio planetario»: the model, and what the page and chapter 14 say about it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { AGE, COLD, HOT, NOW, star, story } from '../../site/assets/planet/model.mjs';
import { freezings, verdict } from '../../site/assets/planet/verdict.mjs';
import { quoted } from '../support/quoted.mjs';

const { says } = quoted('14-instabilita.md');
const BASE = { volcanoes: 1, rocks: 1, ice: true, daisies: false, microbes: false };
const built = (choice = {}) => story({ ...BASE, ...choice });

test('la stella cresce di più della metà in sei miliardi di anni', () => {
  assert.equal(star(NOW), 1);
  const growth = star(AGE) / star(0);
  assert.ok(growth > 1.5 && growth < 1.7);
});
test('con i vulcani e le rocce il pianeta resta abitabile, e si avvicina alla Terra', () => {
  const { habitable, moments } = built();
  assert.equal(Math.round(habitable), AGE);
  const today = moments.find(({ time }) => time >= NOW);
  assert.ok(Math.abs(today.warmth - 15) < 2 && Math.abs(today.carbon - 1) < 0.35);
  says('senza alcun abitante, il pianeta resta abitabile dal principio alla fine');
});
test('senza vulcani gela, senza rocce si scalda', () => {
  assert.equal(built({ volcanoes: 0 }).habitable, 0);
  const hot = built({ rocks: 0 });
  assert.ok(hot.habitable < 0.4 * AGE && hot.moments.at(-1).warmth > HOT);
});
test('i microbi possono peggiorare la propria casa', () => {
  const few = built({ microbes: true });
  assert.ok(few.habitable < AGE / 2 && freezings(few.moments) > 5);
  assert.ok(built({ microbes: true, volcanoes: 2 }).habitable > 0.95 * AGE);
  says('il tempo abitabile si riduce a meno della metà');
});
test('nessuna scelta porta fuori dai numeri, e la storia si può ripetere', () => {
  const lives = [
    { ice: true, microbes: true, daisies: true },
    { ice: false, microbes: true, daisies: false },
    { ice: true, microbes: false, daisies: true },
  ];
  const choices = [0, 0.25, 1, 4].flatMap(volcanoes =>
    [0, 0.25, 2].flatMap(rocks =>
      [0, 3].flatMap(accidents => lives.map(one => ({ volcanoes, rocks, accidents, seed: 5, ...one }))),
    ),
  );
  for (const choice of choices) {
    const told = story(choice);
    assert.equal(told.moments.length, AGE / 10 + 1);
    const sound = ({ warmth, carbon, white }) =>
      warmth > -120 && warmth < 400 && carbon > 0 && white >= 0 && white <= 1;
    assert.ok(told.moments.every(sound), JSON.stringify(choice));
    assert.ok(told.habitable >= 0 && told.habitable <= AGE);
    assert.doesNotMatch(verdict(choice, told), /NaN|undefined|Infinity/);
  }
  const again = { ...BASE, accidents: 2, seed: 8 };
  assert.deepEqual(story(again), story(again));
  assert.ok(COLD < HOT);
});
