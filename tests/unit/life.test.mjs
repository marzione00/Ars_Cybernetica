// The laboratory of the game of life: who is counted, and the memory of the states.
import test from 'node:test';
import assert from 'node:assert/strict';
import { census } from '../../site/assets/life/census.mjs';
import { GALLERY, NAMES } from '../../site/assets/life/words.mjs';
import { FORMS, placed, put } from '../../site/assets/system/forms.mjs';
import { Board, Past } from '../../site/assets/system/life.mjs';
import { generator } from '../../site/assets/system/random.mjs';

test('ogni forma ha un nome, e ogni forma della galleria esiste', () => {
  for (const lattice of ['square', 'hexagon']) {
    assert.deepEqual(Object.keys(NAMES[lattice]).sort(), Object.keys(FORMS[lattice]).sort());
    for (const name of Object.keys(GALLERY[lattice])) assert.ok(placed(lattice, name).length > 1, name);
  }
});
test('il censimento riconosce le forme girate, riflesse e a cavallo del bordo', () => {
  const board = new Board('square', 60);
  // Two gliders in opposite directions, one across the corner; a block close to a blinker.
  for (const [x, y] of placed('square', 'glider')) {
    board.set(board.at(x, y), true);
    board.set(board.at(30 - x, 30 + y), true);
  }
  put(board, 'block', [12, 40]);
  put(board, 'blinker', [16, 40]);
  put(board, 'pentomino', [45, 12]);
  assert.deepEqual(Object.fromEntries(census(board)), { glider: 2, block: 1, blinker: 1, null: 1 });
  const pavement = new Board('hexagon', 40);
  put(pavement, 'pair', [10, 10]);
  put(pavement, 'ring', [30, 20]);
  put(pavement, 'top', [10, 30]);
  for (let t = 0; t < 12; t++) {
    assert.deepEqual(Object.fromEntries(census(pavement)), { pair: 1, ring: 1, top: 1 }, String(t));
    pavement.step();
  }
  assert.deepEqual(census(new Board('square', 20)), []);
});
test('le ceneri del selciato sono quasi soltanto coppie', () => {
  const board = new Board('hexagon', 100);
  board.sow(0.4, generator(1));
  for (let i = 0; i < 400; i++) board.step();
  const [[name, many], ...others] = census(board);
  assert.equal(name, 'pair');
  assert.ok(many > 1.5 * others.reduce((sum, [, count]) => sum + count, 0));
});
test('il ritorno di uno stato si riconosce anche con forme di periodo diverso', () => {
  const board = new Board('square', 60);
  put(board, 'blinker', [10, 10]);
  put(board, 'pulsar', [40, 40]);
  const past = new Past(8);
  for (let t = 0; past.cycle === null && t < 30; t++) {
    past.look(board, t);
    board.step();
  }
  assert.deepEqual([past.entered, past.cycle], [0, 6]);
  past.forget();
  assert.deepEqual([past.entered, past.cycle], [null, null]);
});
