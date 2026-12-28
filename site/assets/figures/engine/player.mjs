// The frame of a figure: the drawing, the sentence of the step, the commands. A figure without steps is only a drawing.
//
// A figure is an object { scene, steps, show, focus }:
//   steps       the sentences, one for each moment
//   show(k, t)  draws the moment k; t goes from 0 to 1 while the moment arrives from the one before
//   focus(k)    where to look at the moment k, across the drawing: a narrow screen shows only a part of a wide one
// show() depends on nothing else, so that a moment can be reached from any other.
import { button, el, still } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { smooth } from './space.mjs';

const MOVE = 1300; // milliseconds of a movement
const READING = 24; // milliseconds for each character of a sentence
const SHORTEST = 1500;

export class Player {
  /** caption: the element that stands under the drawing. */
  constructor({ scene, steps = [], show, focus }, caption) {
    Object.assign(this, { scene, steps, show, focus, at: 0, playing: false, frame: 0, timer: 0 });
    this.sentence = el('p', { class: 'moment' });
    this.stage = el('div', { class: 'stage', tabindex: '0' }, scene.frame());
    this.node = el('figure', { class: 'figure' }, this.stage);
    if (steps.length) this.node.append(this.sentence, this.commands());
    if (caption) this.node.append(caption);
    if (steps.length) this.arrive(false);
  }
  commands() {
    this.start = button('', () => (this.playing ? this.pause() : this.play()), { class: 'primary' });
    this.back = button(it`Indietro`, () => this.go(this.at - 1, false));
    this.next = button(it`Passo`, () => this.go(this.at + 1, true));
    this.count = el('span', { class: 'count' });
    return el('div', { class: 'tools' }, this.start, this.back, this.next, this.count);
  }
  /** Goes to a moment by the hand of the user: the sentence is also said by a screen reader. */
  go(moment, moving) {
    this.pause();
    this.sentence.setAttribute('role', 'status');
    this.at = Math.max(0, Math.min(this.steps.length - 1, moment));
    this.arrive(moving);
  }
  play() {
    if (this.at === this.steps.length - 1) this.at = 0;
    this.sentence.removeAttribute('role');
    this.playing = true;
    this.arrive(false);
    this.wait();
  }
  wait() {
    const rest = Math.max(SHORTEST, READING * this.steps[this.at].length);
    this.timer = setTimeout(() => {
      // A figure that has left the page stops.
      if (!this.playing || !this.node.isConnected) return;
      if (this.at === this.steps.length - 1) {
        this.pause();
        return;
      }
      this.at++;
      this.arrive(true);
      this.wait();
    }, rest + MOVE);
  }
  pause() {
    this.playing = false;
    clearTimeout(this.timer);
    this.refresh();
  }
  refresh() {
    const last = this.at === this.steps.length - 1;
    this.start.textContent = this.playing ? it`Pausa` : last ? it`Ricomincia` : it`Avvia`;
    this.back.disabled = !this.at;
    this.next.disabled = last;
    this.count.textContent = `${this.at + 1} / ${this.steps.length}`;
  }
  arrive(moving) {
    cancelAnimationFrame(this.frame);
    this.sentence.textContent = this.steps[this.at];
    this.refresh();
    if (this.focus) requestAnimationFrame(() => this.turn(moving && !still()));
    if (!moving || still()) {
      this.show(this.at, 1);
      return;
    }
    const from = performance.now();
    const draw = now => {
      const share = Math.max(0, Math.min(1, (now - from) / MOVE));
      this.show(this.at, smooth(share));
      if (share < 1) this.frame = requestAnimationFrame(draw);
    };
    this.show(this.at, 0);
    this.frame = requestAnimationFrame(draw);
  } /** Brings into sight the part of a wide drawing that the moment speaks of; a drawing that fits does not move. */
  turn(gently) {
    const [left, , width] = this.scene.node.getAttribute('viewBox').split(' ').map(Number);
    const across = this.scene.node.getBoundingClientRect().width;
    this.stage.scrollTo({
      left: ((this.focus(this.at) - left) / width) * across - this.stage.clientWidth / 2,
      behavior: gently ? 'smooth' : 'auto',
    });
  }
}
