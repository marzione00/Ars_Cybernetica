// The challenges of Ludus Vitae: the answers that the search has found are played again here, and the referee of the page
// must give them the same marks. tools/challenges.mjs writes both the answers and the marks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { clearing } from '../../site/assets/life/clearing.mjs';
import { Course } from '../../site/assets/life/course.mjs';
import { CHARGES, PLACES } from '../../site/assets/life/trail/charges.mjs';
import { ASKED, addressOf, fromAddress, taskOf as composed } from '../../site/assets/life/trail/composed.mjs';
import { taskOf } from '../../site/assets/life/trail/daily.mjs';
import { bestOf, sound } from '../../site/assets/life/trail/progress.mjs';
import { RECORDS } from '../../site/assets/life/trail/records.mjs';
import { MEASURES, Referee, figure, runsOf } from '../../site/assets/life/trail/referee.mjs';
import { REGIONS, TASKS } from '../../site/assets/life/trail/regions.mjs';
import { covered, disc, steps } from '../../site/assets/system/forms.mjs';
import { Board } from '../../site/assets/system/life.mjs';

const ANSWERS = JSON.parse(readFileSync(new URL('answers.json', import.meta.url)));

/** The board of a challenge, empty, and its middle. */
function boardOf({ lattice, room }) {
  const { wide, high, middle, open } = clearing(lattice, room);
  return { board: new Board(lattice, wide, high, undefined, open), middle };
}
/** The points of an answer: stones, or forms in the hand. */
const pointsOf = (task, { stones, laid = [] }) =>
  stones
    ? stones.split(' ').map(pair => pair.split(',').map(Number))
    : laid.flatMap(([form, a, b, turns, mirrored]) =>
        figure(task.lattice, { form, at: [a, b], turns, mirrored: Boolean(mirrored) }),
      );
/** Plays an answer in every run: its marks, or null if it fails. */
function played(task, points) {
  const referee = new Referee(task);
  const course = new Course();
  do {
    const { board, middle } = boardOf(task);
    const places = referee.ground(board, middle);
    const mine = covered(board, points, middle);
    assert.equal(mine.length, points.length, task.id + ': fuori dalla radura');
    for (const place of [...places.given, ...mine]) board.set(place, true);
    course.begin(board);
    referee.begin(course, places);
    let end = null;
    while (end === null) {
      course.step();
      end = referee.look();
    }
    if (!end) return null;
  } while (referee.next());
  return referee.marks(points.length);
}

test('le sfide sono sessanta, dieci per ogni regione, e ciascuna sta nella propria radura', () => {
  assert.equal(TASKS.length, 60);
  assert.equal(new Set(TASKS.map(({ id }) => id)).size, 60);
  for (const list of Object.values(REGIONS)) assert.equal(list.length, 10);
  for (const task of TASKS)
    for (const { given = [], lit = [], gate = [] } of runsOf(task))
      for (const point of [...given.flatMap(one => figure(task.lattice, one)), ...lit.flat(), ...gate])
        assert.ok(steps(task.lattice, point) <= task.room, `${task.id}: ${point}`);
});
test('l’arbitro riconosce le soluzioni trovate dalla ricerca, con le stesse misure', () => {
  for (const task of TASKS)
    for (const name of MEASURES) {
      const answer = ANSWERS[task.id][name];
      assert.deepEqual(played(task, pointsOf(task, answer)), answer.marks, `${task.id}, ${name}`);
    }
});
test('nessuna sfida si vince senza posare nulla', () => {
  for (const task of TASKS) assert.equal(played(task, []), null, task.id);
});
test('ogni sfida ha le sue parole, e la sua misura migliore è quella delle soluzioni', () => {
  assert.deepEqual(Object.keys(CHARGES).sort(), TASKS.map(({ id }) => id).sort());
  assert.deepEqual(Object.keys(PLACES), Object.keys(REGIONS));
  for (const { id } of TASKS)
    assert.deepEqual(
      RECORDS[id],
      MEASURES.map((name, i) => ANSWERS[id][name].marks[i]),
      id,
    );
});
test('le misure migliori si conservano una per una, e ciò che è guasto non torna', () => {
  const long = TASKS.find(({ id }) => id === 'long');
  const block = TASKS.find(({ id }) => id === 'block');
  assert.deepEqual(bestOf(block, [4, 1, 4], [3, 2, 4]), [3, 1, 4]);
  assert.deepEqual(bestOf(long, [4, 17, 23], [5, 35, 54]), [4, 35, 23]);
  assert.deepEqual(bestOf(block, undefined, [3, 2, 4]), [3, 2, 4]);
  for (const wrong of [null, 'x', [1.5, -2, 1e9], { 0: '3' }]) assert.deepEqual(sound(wrong), [0, 0, 0]);
});

/** Every beginning with so few stones that they can all be tried. */
function* beginnings(places, many, from = 0) {
  if (!many) yield [];
  else
    for (let i = from; i <= places.length - many; i++)
      for (const rest of beginnings(places, many - 1, i + 1)) yield [places[i], ...rest];
}
test('la sfida del giorno è la stessa per tutti, cambia ogni giorno e ha una soluzione', () => {
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const day = new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10);
    const { task, marks } = taskOf(day);
    assert.deepEqual(taskOf(day).task, task);
    seen.add(task.lattice + task.lit[0]);
    assert.ok(task.lit[0].length > task.stones, day);
    for (const point of task.lit[0]) assert.ok(steps(task.lattice, point) <= task.room, day);
    // Mondays and Tuesdays are easy enough to be solved here by trying everything.
    if (marks[0] > 4 || marks[1] > 1) continue;
    const places = disc(2, task.lattice);
    let found = null;
    for (const points of beginnings(places, marks[0])) if (!found) found = played(task, points);
    assert.ok(found, day);
  }
  assert.ok(seen.size > 55);
});
test('una sfida composta viaggia nell’indirizzo, e un indirizzo guasto non è una sfida', () => {
  const parts = { lattice: 'hexagon', stones: 3, given: [[0, 0], [1, 0], [-12, 5]], lit: [[4, -4]] }; // prettier-ignore
  for (const name of Object.keys(ASKED)) {
    const task = composed({ ...parts, name, wanted: 7 });
    const address = addressOf(task, [2, 31, 40]);
    const back = fromAddress(address);
    assert.deepEqual(back.marks, [2, 31, 40]);
    assert.equal(addressOf(back.task, back.marks), address);
    assert.deepEqual(back.task.goal, task.goal);
    assert.deepEqual(new Set(back.task.given[0].points.map(String)), new Set(parts.given.map(String)));
  }
  const good = '#gara.q.4.r.12-12-2o.12-11-o.1-1-5';
  assert.ok(fromAddress(good));
  for (const wrong of [
    good.replace('.q.', '.x.'),
    good.replace('.4.', '.0.'),
    good.replace('.4.', '.13.'),
    good.replace('.r.', '.r3.'),
    good.replace('.r.', '.c.'),
    good.replace('.r.', '.c61.'),
    good.replace('2o', '26o'),
    good.replace('2o', '<b>'),
    good.replace('12-11-o', ''),
    good.replace('1-1-5', '1-1-0'),
    good.replace('1-1-5', '1-1'),
    good + '.1',
    good.replace('2o', '2o'.repeat(2000)),
  ])
    assert.equal(fromAddress(wrong), null, wrong.slice(0, 80));
});
