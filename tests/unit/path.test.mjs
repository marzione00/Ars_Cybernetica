// The path of the challenges: each of them has an answer that is accepted, and is not won by doing nothing.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Course } from '../../site/assets/life/course.mjs';
import { PATH, judge, pointsOf, steps } from '../../site/assets/life/path.mjs';
import { island } from '../../site/assets/life/island.mjs';
import { figure } from '../../site/assets/life/trail.mjs';
import { covered } from '../../site/assets/system/forms.mjs';
import { Board } from '../../site/assets/system/life.mjs';

const LONG = 1500;
const made = new Map();
/** The smallest island, whose shape is calculated once; and its middle, which is where the page begins. */
function pavement(lattice) {
  if (!made.has(lattice)) made.set(lattice, island(lattice, 'small'));
  const { wide, high, open } = made.get(lattice);
  const board = new Board(lattice, wide, high, undefined, open);
  return { board, middle: board.at(wide / 2 + 6, Math.round(high * 0.62)) };
}
/** Lays a challenge with an answer, or without, and lets time go until it is decided. */
function played(task, answer) {
  const { board, middle } = pavement(task.lattice);
  const lay = points => {
    const places = covered(board, points, middle);
    assert.equal(places.length, points.length, task.id + ': fuori dal selciato');
    for (const place of places) board.set(place, true);
  };
  for (const one of task.given ?? []) lay(figure(task.lattice, one));
  if (answer?.stones) lay(pointsOf(answer.stones));
  else if (answer) lay(figure(task.lattice, { form: task.hand, ...answer }));
  const lit = Array.isArray(task.lit) ? covered(board, task.lit, middle) : task.lit ? [middle] : [];
  const course = new Course();
  course.begin(board);
  let end = judge(task, course, lit);
  while (end === null && course.t < LONG) {
    course.step();
    end = judge(task, course, lit);
  }
  return { end, course };
}

test('ogni sfida ha una soluzione, che il giudice riconosce', () => {
  for (const task of PATH) {
    assert.equal(played(task, task.solved).end, true, task.id);
    if (task.lit?.far) assert.ok(steps([0, 0], task.solved.at) >= task.lit.far, task.id);
    if (task.solved.stones) assert.ok(pointsOf(task.solved.stones).length <= task.stones, task.id);
  }
});
test('nessuna sfida si vince senza fare nulla', () => {
  for (const task of PATH) if (task.given) assert.notEqual(played(task, null).end, true, task.id);
});
test('nella porta l’aliante lasciato solo passa', () => {
  const task = PATH.find(({ id }) => id === 'gate');
  assert.equal(played({ ...task, goal: { reach: true } }, null).end, true);
});
