// What Ludus Vitae knows without a page: the figures written in an address, time in both directions, the numbers of the
// atlas and of the museum, the island.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fromAddress, toAddress } from '../../site/assets/life/address.mjs';
import { groupAt } from '../../site/assets/life/census.mjs';
import { Course } from '../../site/assets/life/course.mjs';
import { island } from '../../site/assets/life/island.mjs';
import { PERIODS } from '../../site/assets/life/periods.mjs';
import {
  FORMS,
  bent,
  centred,
  covered,
  mirrored,
  put,
  read,
  shape,
  straight,
  turned,
  written,
} from '../../site/assets/system/forms.mjs';
import { Board, LATTICES } from '../../site/assets/system/life.mjs';
import { generator } from '../../site/assets/system/random.mjs';
import { LIMIT, SIDE, SOUPS, SOWN, followed, soup } from '../../tools/atlas.mjs';
import { read as textOf } from '../support/files.mjs';

const SEVEN = [0, 1, 2, 3, 4, 5, 6];
const counts = mask => SEVEN.filter(i => (mask >> i) & 1);
const sorted = points => points.map(String).sort();

test('una figura scritta si rilegge uguale, e sei o quattro giri la riportano a sé stessa', () => {
  for (const lattice of ['square', 'hexagon'])
    for (const name of Object.keys(FORMS[lattice])) {
      const points = shape(lattice, name);
      assert.deepEqual(sorted(centred(read(written(points)))), sorted(points), name);
      let now = points;
      for (let i = 0; i < (lattice === 'hexagon' ? 6 : 4); i++)
        now = now.map(point => turned(lattice, point));
      assert.deepEqual(sorted(now), sorted(points), name);
      assert.deepEqual(sorted(points.map(mirrored).map(mirrored)), sorted(points), name);
    }
  for (const point of [
    [3, 4],
    [3, 5],
    [-2, -3],
  ])
    assert.deepEqual(bent('hexagon', straight('hexagon', point)), point);
});
test('una figura girata si comporta come l’originale', () => {
  const lives = points => {
    const board = new Board('hexagon', 60);
    for (const place of covered(board, points, board.at(30, 31))) board.set(place, true);
    return Array.from({ length: 12 }, () => (board.step(), board.living));
  };
  for (const name of Object.keys(FORMS.hexagon)) {
    const points = shape('hexagon', name);
    assert.deepEqual(lives(points.map(point => turned('hexagon', point))), lives(points), name);
    assert.deepEqual(lives(points.map(mirrored)), lives(points), name);
  }
});
test('un indirizzo porta la figura e la regola, e nient’altro', () => {
  const board = put(new Board('square', 40, 40, { birth: [3, 6], stay: [2, 3] }), 'glider', [9, 12]);
  const address = toAddress(board);
  const found = fromAddress(address);
  assert.deepEqual([found.lattice, found.rule], ['square', { birth: [3, 6], stay: [2, 3] }]);
  assert.deepEqual(sorted(found.points), sorted(shape('square', 'glider')));
  assert.deepEqual(fromAddress(address.replaceAll('$', '%24')), found);
  assert.deepEqual(fromAddress('#e.2-35'), {
    lattice: 'hexagon',
    rule: { birth: [2], stay: [3, 5] },
    points: [],
  });
  assert.equal(toAddress(new Board('square', 10)), null);
  const crowded = new Board('hexagon', 200);
  crowded.sow(0.5, generator(1));
  assert.equal(toAddress(crowded), null);
  for (const text of [
    '',
    '#testo',
    '#e.7-35.2o',
    '#e.0-35.2o',
    '#q.3-23.',
    '#q.3-23.99999o',
    '#q.3-23.9999o9999o9999o',
    '#q.3-23.<img src=x onerror=alert(1)>',
    '#q.3-23.2o' + 'b'.repeat(5000),
    '#e.2-35.2o.2o',
  ])
    assert.equal(fromAddress(text), null, text.slice(0, 30));
});
test('una figura si raccoglie dal selciato con tutti i sassi che la toccano', () => {
  const board = put(put(new Board('hexagon', 60), 'ring', [20, 20]), 'pair', [40, 40]);
  assert.equal(groupAt(board, board.at(20, 20)).length, 6);
  assert.equal(groupAt(board, board.at(10, 50)).length, 0);
  const points = centred(groupAt(board, board.at(21, 20)).map(point => straight('hexagon', point)));
  assert.deepEqual(sorted(points), sorted(shape('hexagon', 'ring')));
});
test('il tempo torna indietro, e riprende da dove lo si lascia', () => {
  const course = new Course();
  const board = new Board('hexagon', 40);
  board.sow(0.4, generator(7));
  course.begin(board);
  for (let i = 0; i < 20; i++) course.step();
  const [late, count] = [board.cells.slice(), course.states.length];
  course.back(12);
  assert.deepEqual([course.t, course.living, course.states.length], [12, board.living, count]);
  assert.ok(course.coming.length > 0);
  for (let i = 0; i < 8; i++) course.step();
  assert.deepEqual(board.cells, late);
  course.back(3);
  board.set(0, !board.cells[0]);
  course.touched();
  assert.equal(course.states.length, 5);
  course.touched();
  assert.equal(course.states.length, 5, 'due tocchi di seguito sono un solo stato');
});
test('ciò che sta per cambiare è ciò che cambia, e guardarlo non cambia nulla', () => {
  const course = new Course();
  const board = put(new Board('hexagon', 40), 'rose', [20, 20]);
  course.begin(board);
  const [before, coming] = [board.cells.slice(), course.coming];
  assert.deepEqual(board.cells, before);
  course.step();
  assert.deepEqual(
    [...before.keys()].filter(i => before[i] !== board.cells[i]),
    coming,
  );
});
test('un viaggio si riconosce, e una figura che batte sul posto non viaggia', () => {
  const run = (name, times) => {
    const course = new Course();
    course.begin(put(new Board('hexagon', 60), name, [30, 30]));
    for (let i = 0; i < times; i++) course.step();
    return course.journey;
  };
  assert.deepEqual(run('glider', 5), { after: 5, by: [1, -1] });
  assert.equal(run('glider', 4), null);
  assert.equal(run('ring', 9), null);
});
test('l’atlante dice ciò che il reticolo fa', () => {
  const { when, period, share, moved } = JSON.parse(textOf('assets/life/rules.json'));
  for (const list of [when, period, share, moved]) assert.equal(list.length, 8192);
  // The fast calculation of the tool and the board of the page agree, for some rules of every kind.
  for (const [birth, stay] of [
    [4, 40],
    [16, 123],
    [62, 56],
    [8, 38],
    [102, 116],
  ]) {
    const courses = SOUPS.map(seed => {
      const start = soup(seed);
      const board = new Board('hexagon', SIDE, SIDE, { birth: counts(birth), stay: counts(stay) });
      board.sow(SOWN, generator(seed));
      board.cells.forEach((alive, i) => assert.equal(alive, (start[i >> 5] >>> (i & 31)) & 1));
      const course = new Course();
      course.begin(board);
      while (course.cycle === null && course.t < 700) course.step();
      const { when: from, period: every } = followed(birth, stay, start);
      assert.deepEqual([course.settled, course.cycle], [from, every], [birth, stay, seed].join(' '));
      return from;
    });
    assert.equal(when[(birth >> 1) * 128 + stay], courses.sort((a, b) => a - b)[1]);
  }
  const restless = when.filter(one => one === LIMIT).length;
  assert.ok(restless > 4500 && restless < 4900, String(restless));
});
test('ogni figura del museo ha il periodo scritto sotto', () => {
  for (const [period, code] of Object.entries(PERIODS)) {
    const board = new Board('hexagon', 90);
    for (const place of covered(board, centred(read(code)), board.at(45, 44))) board.set(place, true);
    const first = board.cells.slice();
    let t = 0;
    do {
      board.step();
      t++;
    } while (t < 1000 && !first.every((v, i) => v === board.cells[i]));
    assert.equal(t, Number(period));
  }
});
test('sull’isola si vive soltanto sul selciato, con esagoni e con quadrati', () => {
  for (const lattice of ['hexagon', 'square']) {
    const { wide, high, open, heights } = island(lattice, 'small');
    const board = new Board(lattice, wide, high, LATTICES[lattice].rule, open);
    assert.ok(board.room > 6000, String(board.room));
    assert.equal(high % 2, 0);
    board.sow(0.5, generator(2));
    for (let i = 0; i < 30; i++) board.step();
    board.cells.forEach((alive, i) => alive && assert.ok(open[i] && heights[i * 4] > 0.9));
    // Something grows as far as the shore, and stays within it.
    assert.ok(board.living > 100);
  }
});
