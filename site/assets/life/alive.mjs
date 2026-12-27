// Small boards that live by themselves on a page, all with the same beat, and only while somebody can see them.
import { still } from '../common/dom.mjs';
import { paint } from './picture.mjs';

const BEAT = 160; // milliseconds

export class Alive {
  constructor() {
    this.boards = new Map(); // the canvas and its board
    this.seen = new Set();
    this.eye = new IntersectionObserver(list => {
      for (const { target, isIntersecting } of list) this.seen[isIntersecting ? 'add' : 'delete'](target);
      for (const canvas of this.seen) this.draw(canvas);
    });
    setInterval(() => {
      if (document.hidden || still()) return;
      for (const canvas of this.seen) {
        this.boards.get(canvas).step();
        this.draw(canvas);
      }
    }, BEAT);
  }
  draw(canvas) {
    paint(canvas, this.boards.get(canvas));
  }
  /** Gives a board to a canvas, which from now on shows it. */
  show(canvas, board) {
    this.boards.set(canvas, board);
    this.eye.observe(canvas);
    if (this.seen.has(canvas)) this.draw(canvas);
  }
  again() {
    for (const canvas of this.seen) this.draw(canvas);
  }
}
