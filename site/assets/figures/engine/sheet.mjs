// A flat figure, for what must be counted or compared: the same parts as a scene, without the perspective.
// A point is [x, y] on the drawing, with y downwards.
import { svg } from '../../common/dom.mjs';
import { Scene } from './scene.mjs';

export class Sheet extends Scene {
  constructor(label) {
    super(label);
    this.at = ([x, y]) => [x, y];
  }
  /** A rectangle with a text inside: write() changes the text. */
  cell([x, y], [w, h], text = '', colour = '') {
    const part = this.tile(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
      colour,
    );
    const inside = svg('text', { x: x + w / 2, y: y + h / 2 + 5 }, text);
    part.node.append(inside);
    part.write = value => {
      inside.textContent = value;
      return part;
    };
    return part;
  }
  /** A row of cells, one for each text. */
  row([x, y], texts, { w = 30, h = 34, gap = 3, colour = '' } = {}) {
    return texts.map((text, i) => this.cell([x + i * (w + gap), y], [w, h], text, colour));
  }
  /** A text takes room: here the names stand at the edges of the drawing. */
  text([x, y], text, name = '') {
    const wide = text.length * 8.6;
    const left = name.includes('start') ? x : name.includes('end') ? x - wide : x - wide / 2;
    this.include([
      [left, y - 14],
      [left + wide, y + 4],
    ]);
    return super.text([x, y], text, name);
  }
  /** The outline of a circle. */
  ring([x, y], r, colour) {
    this.include([
      [x - r, y - r],
      [x + r, y + r],
    ]);
    const part = this.add(new this.Part(this, 'round', svg('circle', { cx: x, cy: y, r })));
    return part.colour(colour);
  }
}
