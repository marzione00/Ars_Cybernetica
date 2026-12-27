// The path of the challenges as the reader follows it: the list, the one that is open, what has been solved.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { recall, remember } from '../common/memory.mjs';
import { covered, shape, straight, turned } from '../system/forms.mjs';
import { PATH, judge, pointsOf, steps } from './path.mjs';
import { TASKS } from './words.mjs';

const SOLVED = 'sfide';

/** The points of something that a challenge lays, in the coordinates that turn. */
export function figure(lattice, { form, points, at = [0, 0], turns = 0 }) {
  let list = form ? shape(lattice, form) : pointsOf(points);
  for (let i = 0; i < turns; i++) list = list.map(point => turned(lattice, point));
  return list.map(([q, r]) => [q + at[0], r + at[1]]);
}

export class Trail {
  /** open(task): the page prepares the board of a challenge; leave(): it goes back to playing freely. */
  constructor({ open, leave }) {
    Object.assign(this, { open, leave, task: null });
    const known = recall(SOLVED);
    this.solved = new Set(Array.isArray(known) ? known.filter(id => PATH.some(task => task.id === id)) : []);
    this.node = el('div', { class: 'trail' });
    this.list();
  }
  list() {
    this.task = null;
    this.node.replaceChildren(
      el(
        'p',
        { class: 'about' },
        it`Dodici sfide, da ciò che resta a ciò che calcola. Risolte: ${this.solved.size}.`,
      ),
      el(
        'ol',
        {},
        PATH.map(task =>
          el(
            'li',
            { class: this.solved.has(task.id) ? 'solved' : null },
            button(TASKS[task.id].title, () => this.begin(task)),
          ),
        ),
      ),
    );
  }
  /** Prepares a challenge, or prepares it again. */
  begin(task) {
    Object.assign(this, { task, left: task.stones ?? 0, mine: [], given: [], lit: [], over: false });
    this.open(task);
    this.tell(TASKS[task.id].text, [[it`Un aiuto`, () => this.tell(TASKS[task.id].hint, [this.again])]]);
  }
  get text() {
    return TASKS[this.task.id].text;
  }
  get again() {
    return [it`Ricomincia`, () => this.begin(this.task)];
  }
  tell(text, actions) {
    const { title } = TASKS[this.task.id];
    this.node.replaceChildren(
      el('h3', {}, title),
      el('p', { role: 'status' }, text),
      el('p', { class: 'left' }, this.count),
      el(
        'div',
        { class: 'tools' },
        actions.map(([label, does]) => button(label, does)),
        button(it`Tutte le sfide`, () => {
          this.list();
          this.leave();
        }),
      ),
    );
  }
  get count() {
    const { task, left, over } = this;
    if (over || !task.stones) return '';
    return left === 1 ? it`Resta un sasso da posare.` : it`Restano ${left} sassi da posare.`;
  }
  recount() {
    this.node.querySelector('.left').textContent = this.count;
  }
  /** The middle of the board is known: what the challenge lays on it, and the places that it lights. */
  furnish(board, middle) {
    const { task } = this;
    this.middle = middle;
    this.given = (task.given ?? []).flatMap(one => covered(board, figure(task.lattice, one), middle));
    this.lit = Array.isArray(task.lit) ? covered(board, task.lit, middle) : task.lit ? [middle] : [];
    for (const place of this.given) board.set(place, true);
  }
  /** A stone laid or taken away by the reader; it says whether the challenge allows it. */
  stone(board, place) {
    if (this.over || !this.task.stones || this.given.includes(place)) return false;
    const there = this.mine.includes(place);
    if (!there && !this.left) return false;
    this.mine = there ? this.mine.filter(one => one !== place) : [...this.mine, place];
    this.left += there ? 1 : -1;
    board.set(place, !there);
    this.recount();
    return true;
  }
  /** The figure of the challenge laid down; laying it again moves it. Not on what is there, and not too close. */
  figure(board, points, place) {
    if (this.over || !this.task.hand) return false;
    const places = covered(board, points, place);
    const at = i => straight(board.lattice, [i % board.wide, Math.floor(i / board.wide)]);
    const { far } = this.task.lit ?? {};
    const near = far && steps(at(place), at(this.middle)) < far;
    if (near || places.length < points.length || places.some(one => this.given.includes(one))) return false;
    for (const one of this.mine) board.set(one, false);
    for (const one of places) board.set(one, true);
    this.mine = places;
    return true;
  }
  /** After a generation: whether the challenge has ended. */
  judge(course) {
    if (!this.task || this.over) return false;
    const end = judge(this.task, course, this.lit);
    if (end === null) return false;
    this.over = true;
    if (end) {
      this.solved.add(this.task.id);
      remember(SOLVED, [...this.solved]);
      const next = PATH[PATH.indexOf(this.task) + 1];
      this.tell(
        it`Riuscita. ${TASKS[this.task.id].done}`,
        next ? [[it`La prossima`, () => this.begin(next)]] : [],
      );
    } else this.tell(it`Questa volta no. ${TASKS[this.task.id].text}`, [this.again]);
    return true;
  }
}
