// A challenge as the reader follows it: what is laid and what remains in the hand, one run after the other, what is said at
// the end, and how the answer compares with the best that is known.
import { button, el } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { heads } from '../../play/page.mjs';
import { centred, covered, steps, straight } from '../../system/forms.mjs';
import { MEASURES, Referee, better, counts } from './referee.mjs';

const MEASURE_NAMES = { stones: it`sassi`, time: it`tempo`, space: it`spazio` };

export class Trail {
  /**
   * What the page does for a challenge. prepare(task, kerb): makes its board, and gives { board, middle }; sign(marked):
   * paints the places of a run; laid(): something has been laid, and time is at its beginning; run(): the next run begins;
   * leave(): back to the list. tools: the node of the hand, which stands here when there are forms to be laid.
   */
  constructor(page) {
    Object.assign(this, { page, open: null });
    this.node = el('div', { class: 'trail' });
  }
  get task() {
    return this.open?.task ?? null;
  }
  /**
   * Begins a challenge, one of those of challenges.mjs: { task, charge: { title, text, hint, done }, where, kerb, best: the
   * marks to be compared with, rival: whose they are, keep(marks): writes an answer down and gives the best of the reader,
   * next(): the challenge that follows, more(marks): other commands for those who succeed }.
   */
  begin(open) {
    Object.assign(this, { open, mine: [], over: false });
    this.referee = new Referee(open.task);
    Object.assign(this, this.page.prepare(open.task, open.kerb));
    this.enter();
    this.page.laid();
    this.ask();
  }
  close() {
    this.open = null;
  }
  /** The present run: the board is empty, and receives what is given and what the reader has laid. */
  enter() {
    const { board, middle, referee, open } = this;
    this.places = referee.ground(board, middle);
    this.seen = 0;
    board.clear();
    for (const place of [...this.places.given, ...this.mine.flatMap(one => one.places)])
      board.set(place, true);
    this.page.sign({
      lit: this.places.lit.flat(),
      shut: this.places.gate,
      free: open.task.zone || open.task.apart ? this.allowed() : [],
    });
  }
  /** Back to the first run, with what the reader has laid still in its place. */
  rewind() {
    this.over = false;
    this.referee.again();
    this.enter();
    this.page.laid();
    this.ask();
  }
  // ---- What the reader lays
  at = place => straight(this.board.lattice, [place % this.board.wide, Math.floor(place / this.board.wide)]);
  allows(place) {
    const { zone, apart, lattice } = this.task;
    const [here, middle] = [this.at(place), this.at(this.middle)];
    const far = ([a, b]) => steps(lattice, here, [middle[0] + a, middle[1] + b]);
    return this.board.holds(place) && (!zone || far(zone) <= zone[2]) && (!apart || far(apart) >= apart[2]);
  }
  allowed() {
    return [...this.board.cells.keys()].filter(place => this.allows(place));
  }
  /** What is given in any of the runs, where nothing can be laid. */
  get taken() {
    const { board, middle, referee } = this;
    return referee.runs.flatMap(run => referee.ground(board, middle, run).given);
  }
  get stones() {
    return this.mine.reduce((sum, { places }) => sum + places.length, 0);
  }
  /** The forms that are still in the hand: [name, how many]; null where the stones are laid one by one. */
  get hand() {
    const laid = name => this.mine.filter(one => one.name === name).length;
    return this.task.hand?.map(([name, many]) => [name, many - laid(name)]) ?? null;
  }
  /** A stone laid or taken away; it says whether the challenge allows it. */
  stone(place) {
    if (this.over || this.task.hand) return false;
    const there = this.mine.some(({ places }) => places[0] === place);
    if (!there && (this.stones >= this.task.stones || !this.allows(place) || this.taken.includes(place)))
      return false;
    this.mine = there
      ? this.mine.filter(({ places }) => places[0] !== place)
      : [...this.mine, { places: [place] }];
    this.board.set(place, !there);
    this.changed();
    return true;
  }
  /** A form laid by its middle, not in contact with what is already there. */
  figure(name, points, place) {
    const left = !this.over && this.hand?.find(([one]) => one === name)?.[1];
    if (!left) return false;
    const places = covered(this.board, points, place);
    const near = new Set(this.around([...this.taken, ...this.mine.flatMap(one => one.places)]));
    if (!this.allows(place) || places.length < points.length || places.some(one => near.has(one)))
      return false;
    for (const one of places) this.board.set(one, true);
    this.mine = [...this.mine, { name, places }];
    this.changed();
    return true;
  }
  around(places) {
    const { near, cells } = this.board;
    const many = near.length / cells.length;
    return places.flatMap(place => [place, ...near.subarray(place * many, (place + 1) * many)]);
  }
  /** Takes back a form that the reader has laid: its name and its points; null if there is none here. */
  lift(place) {
    const found = !this.over && this.mine.find(one => one.name && one.places.includes(place));
    if (!found) return null;
    this.mine = this.mine.filter(one => one !== found);
    for (const one of found.places) this.board.set(one, false);
    this.changed();
    return { name: found.name, points: centred(found.places.map(this.at)) };
  }
  changed() {
    this.seen = 0;
    this.node.querySelector('.left').textContent = this.left;
    this.page.laid();
  }
  // ---- What happens then
  /** Before a generation: from the beginning of a run the referee looks at everything. */
  ready(course) {
    if (!this.open || this.over || course.t) return;
    this.seen = 0;
    this.referee.begin(course, this.places);
  }
  /** After a generation: whether something has been decided. A generation that has been seen already says nothing new. */
  judge(course) {
    if (!this.open || this.over || course.t <= this.seen) return false;
    this.seen = course.t;
    const end = this.referee.look();
    if (end === null) return false;
    if (end && this.referee.next()) {
      this.enter();
      this.page.run();
      this.ask(it`Il primo caso è riuscito. Ora il secondo.`);
      return true;
    }
    this.over = true;
    if (end) this.succeed(this.referee.marks(this.stones));
    else this.tell(it`Questa volta no. ${this.open.charge.text}`, [this.correct, this.help]);
    return true;
  }
  succeed(marks) {
    const { charge, next, keep, more } = this.open;
    const own = keep(marks);
    this.tell(
      it`Riuscita. ${charge.done}`,
      [
        next && [it`La prossima`, () => this.begin(next()), { class: 'primary' }],
        [it`Migliora`, () => this.rewind()],
        ...(more?.(marks) ?? []),
      ],
      this.compare(marks, own),
    );
  }
  /** The marks of this answer beside the best of the reader and the best that is known. */
  compare(marks, own) {
    const { task, best, rival } = this.open;
    const rows = MEASURES.map((name, i) => {
      if (!counts(task, i)) return null;
      const equal = !best || !better(task, i, best[i], own[i]);
      const beyond = best && better(task, i, own[i], best[i]);
      return el(
        'tr',
        { class: equal ? 'held' : null },
        el('th', { scope: 'row' }, MEASURE_NAMES[name]),
        el('td', {}, whole(marks[i])),
        el('td', {}, whole(own[i]), equal && best && el('span', { class: 'sr-only' }, it`, sigillo`)),
        best && el('td', {}, whole(best[i]), beyond && el('span', { class: 'sr-only' }, it`, superata`)),
      );
    });
    const beyond = best && MEASURES.some((_, i) => counts(task, i) && better(task, i, marks[i], best[i]));
    return [
      el(
        'table',
        { class: 'marks' },
        el('caption', { class: 'sr-only' }, it`Le misure`),
        heads(['', it`questa`, it`la Sua migliore`, ...(best ? [rival] : [])]),
        el('tbody', {}, rows),
      ),
      beyond && el('p', { class: 'beyond' }, it`Questa soluzione fa meglio di quella conosciuta.`),
    ];
  }
  // ---- What is said
  get correct() {
    return [it`Correggi`, () => this.rewind(), { class: 'primary' }];
  }
  get help() {
    const { hint } = this.open.charge;
    return hint && [it`Un aiuto`, () => this.tell(hint, [this.over && this.correct])];
  }
  /** What the challenge asks; before: what has just happened. */
  ask(before = '') {
    this.tell(before || this.open.charge.text, [this.help]);
  }
  tell(text, actions, more = null) {
    const { where, charge } = this.open;
    this.node.replaceChildren(
      ...[
        where && el('p', { class: 'when' }, where),
        el('h2', {}, charge.title),
        el('p', { role: 'status' }, text),
        el('p', { class: 'left' }, this.over ? '' : this.left),
        more,
        this.task.hand && !this.over && this.page.tools,
        el(
          'div',
          { class: 'tools' },
          actions.filter(Boolean).map(([label, does, options]) => button(label, does, options)),
          button(it`Tutte le sfide`, () => this.page.leave()),
        ),
      ]
        .flat()
        .filter(Boolean),
    );
  }
  /** Which case is being tried, if there are more, and what can still be laid. */
  get left() {
    const { at, runs } = this.referee;
    const laid = this.toLay;
    return runs.length > 1 ? `${it`Caso ${at + 1} di ${runs.length}.`} ${laid}` : laid;
  }
  get toLay() {
    const { hand } = this;
    if (!hand) {
      const left = this.task.stones - this.stones;
      return left === 1 ? it`Resta un sasso da posare.` : it`Restano ${left} sassi da posare.`;
    }
    return hand.some(([, many]) => many)
      ? it`La figura in mano si posa con un tocco.`
      : it`La mano è vuota. Una figura posata si riprende con un tocco.`;
  }
}
