// What the pages that fill the window with a scene have in common, beside the panels of drawer.mjs: the preference for one
// of the two drawings, the commands of the view, the width under which the page is that of a telephone.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { recall, remember } from '../common/memory.mjs';
import { menu } from './page.mjs';

export const NARROW = 760; // pixels, as in scene.css: the panels stand under the scene, and begin closed
const DRAWN = 'disegno'; // where the preference is kept, for all the scenes

/** The menu of the drawing. prefer(kind): the reader has chosen one, which is remembered. */
export const drawings = prefer =>
  menu(
    it`Disegno`,
    [
      ['relief', it`in rilievo`],
      ['flat', it`piano`],
    ],
    kind => {
      remember(DRAWN, kind);
      prefer(kind);
    },
  );
/** The menu tells which drawing is there: where the card is missing it is the flat one, whatever was asked. */
export const shownIn = (field, view) => {
  field.querySelector('select').value = view.flat ? 'flat' : 'relief';
};
/** What to begin with: { kind, forced }. Who has asked for the relief has it also where it will be slow. */
export function preferred() {
  const kept = recall(DRAWN);
  return { kind: kept === 'flat' ? 'flat' : 'relief', forced: kept === 'relief' };
}
/** The commands of the view: one of the page, and the two that go nearer and farther; approach(by) changes the distance. */
export function views(first, approach) {
  const zoom = (label, sign, by) => button(sign, () => approach(by), { 'aria-label': label, class: 'zoom' });
  return el(
    'div',
    { class: 'views', role: 'group', 'aria-label': it`Vista` },
    first,
    zoom(it`Avvicina`, '+', 0.8),
    zoom(it`Allontana`, '−', 1.25),
  );
}
