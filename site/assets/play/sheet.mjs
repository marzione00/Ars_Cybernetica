// A sheet over a scene, on which the reader chooses something before going on; and the small signs of what has been won.
import { el } from '../common/dom.mjs';

/** What the sheet covers waits meanwhile, and Escape leaves it. */
export class Sheet {
  constructor(name, returns, label) {
    this.below = [];
    this.node = el('section', {
      ...{ class: `sheet over ${name}`, role: 'dialog', 'aria-labelledby': label },
      ...{ hidden: true, tabindex: '-1' },
      onkeydown: ({ key }) => key === 'Escape' && this.leave(returns),
    });
  }
  /** below: the parts of the page that the sheet covers. */
  open(below) {
    Object.assign(this, { below });
    for (const part of below) part.inert = true;
    this.node.hidden = false;
    this.node.scrollTop = 0;
    this.node.focus({ preventScroll: true });
  }
  /** Closes the sheet, if it is open; then(): what the reader has chosen on it. */
  leave(then = () => {}) {
    for (const part of this.below) part.inert = false;
    this.node.hidden = true;
    then();
  }
}

/** Some signs, as many as can be won, lit as far as they have been. */
export const lights = (many, most) =>
  el(
    'span',
    { class: 'lights', 'aria-hidden': 'true' },
    Array.from({ length: most }, (_, i) => el('i', { class: i < many ? 'lit' : null })),
  );
