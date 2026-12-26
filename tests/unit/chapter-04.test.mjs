// The numbers quoted in chapter 4, «Proprio ed estraneo».
import test from 'node:test';
import assert from 'node:assert/strict';
import { candidates } from '../../site/assets/figures/immunity/cost.mjs';
import { ALTERED, USUAL, strange } from '../../site/assets/figures/immunity/window.mjs';
import { quoted } from '../support/quoted.mjs';

const { shown, means, says } = quoted('04-proprio.md');

test('il repertorio di Darwin I', () => {
  assert.equal(shown('darwin')[0], 0.4175);
  const [{ mean, least, most }] = means('darwin');
  assert.deepEqual(
    [mean, least, most].map(value => Math.round(value * 1000) / 1000),
    [0.429, 0.368, 0.493],
  );
  assert.ok(means('darwin', { m: 26 })[0].mean > 0.92);
  says('41,8%', '42,9%', '36,8 e il 49,3%', '93%');
});
test('la selezione sull’Anfitrite', () => {
  assert.deepEqual(shown('selezione'), [0.979, 0, 1218]);
  const { mean, least, most } = means('selezione')[2];
  assert.deepEqual([Math.round(mean), least, most], [1299, 1186, 1417]);
  const coverage = [7, 8, 9, 10].map(r => shown('selezione', { r })[0]);
  assert.ok(coverage[0] < coverage[1] && coverage[1] > coverage[2] && coverage[2] > coverage[3]);
  assert.equal(Math.round(400 / (251 / 256) ** 60), 1306);
  says('1.218 schede', 'ricevute 818', 'riconosciute 979', '1.306', '1.299', '1.186 e 1.417');
});
test('lacune, aggiornamento, chiamate di sistema, costo', () => {
  assert.equal(shown('lacune')[0], 258);
  assert.equal(shown('lacune', { r: 6 })[0], 22729);
  assert.equal(shown('aggiornamento')[0] * 60, 45);
  const { all, unknown } = strange(ALTERED);
  assert.deepEqual([all.length, unknown.length, strange(USUAL).unknown.length], [18, 4, 0]);
  assert.equal(Math.round(candidates(128)), 33572);
  assert.equal(Math.round(400 / (251 / 256) ** 200 / 100) * 100, 20700);
  says('sono 258', '22.729', 'quarantacinque volte', '20.700');
});
