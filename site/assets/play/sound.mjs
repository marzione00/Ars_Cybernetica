// The sounds of a scene, made by the browser from a few waves: nothing is loaded. They are off until the reader asks for
// them, and the browser remembers it.
import { button } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { recall, remember } from '../common/memory.mjs';

const KEPT = 'suoni';
const SOFT = 0.5; // of the whole
const Player = globalThis.AudioContext;

export class Sound {
  constructor() {
    this.on = Boolean(Player) && recall(KEPT) === true;
    this.button = button(it`Suoni`, () => this.turn(!this.on), { 'aria-pressed': String(this.on) });
    this.button.hidden = !Player;
    // A page may not sound before the reader has touched it.
    if (Player) addEventListener('pointerdown', () => this.on && this.wake(), { once: true });
  }
  turn(on) {
    this.on = on;
    remember(KEPT, on);
    this.button.setAttribute('aria-pressed', String(on));
    if (on) this.wake();
    else this.context?.suspend();
  }
  wake() {
    if (!this.context) {
      this.context = new Player();
      this.whole = this.context.createGain();
      this.whole.gain.value = SOFT;
      this.whole.connect(this.context.destination);
    }
    this.context.resume();
  }
  /** Whether something would be heard now. */
  get ready() {
    return this.on && this.context?.state === 'running';
  }
  /** What is heard from a source for a while: it comes, and goes away slowly. loud: from 0 to 1. */
  swell({ after = 0, lasts, loud, rises = 0.02 }) {
    const { context, whole } = this;
    const [from, gain] = [context.currentTime + after, context.createGain()];
    gain.gain.setValueAtTime(0, from);
    gain.gain.linearRampToValueAtTime(loud, from + rises);
    gain.gain.exponentialRampToValueAtTime(0.0001, from + lasts);
    gain.connect(whole);
    return { gain, from, to: from + lasts };
  }
  /** A note. pitch: in hertz; wave: 'sine', 'triangle'; bends: to which part of its pitch it slides. */
  note({ pitch, wave = 'sine', bends = 1, ...shape }) {
    if (!this.ready) return;
    const { gain, from, to } = this.swell(shape);
    const source = this.context.createOscillator();
    source.type = wave;
    source.frequency.setValueAtTime(pitch, from);
    if (bends !== 1) source.frequency.exponentialRampToValueAtTime(pitch * bends, to);
    source.connect(gain);
    source.start(from);
    source.stop(to);
  }
  /** Air, or water: a noise through a filter that goes from a pitch to another. */
  rustle({ from: low, to: high, ...shape }) {
    if (!this.ready) return;
    const { context } = this;
    const { gain, from, to } = this.swell(shape);
    if (!this.noise) {
      this.noise = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
      const values = this.noise.getChannelData(0);
      for (let i = 0; i < values.length; i++) values[i] = Math.random() * 2 - 1;
    }
    const [source, filter] = [context.createBufferSource(), context.createBiquadFilter()];
    Object.assign(source, { buffer: this.noise, loop: true });
    filter.type = 'bandpass';
    filter.Q.value = 0.9;
    filter.frequency.setValueAtTime(low, from);
    filter.frequency.exponentialRampToValueAtTime(high, to);
    source.connect(filter);
    filter.connect(gain);
    source.start(from);
    source.stop(to);
  }
}
