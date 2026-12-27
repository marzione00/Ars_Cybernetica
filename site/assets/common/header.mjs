// The header of every page: the button of the theme, the list of the chapters and that of the laboratories. The lists open
// and close without this module, because they are <details>; here they also close with Esc, or when the reader goes on
// elsewhere.
import { $ } from './dom.mjs';
import { themeButton } from './theme-button.mjs';

function closing(list) {
  const title = list.querySelector('summary');
  document.addEventListener('pointerdown', ({ target }) => {
    if (!list.contains(target)) list.open = false;
  });
  list.addEventListener('focusout', ({ relatedTarget }) => {
    if (relatedTarget && !list.contains(relatedTarget)) list.open = false;
  });
  list.addEventListener('keydown', ({ key }) => {
    if (key !== 'Escape' || !list.open) return;
    list.open = false;
    title.focus();
  });
}
export function header() {
  themeButton($('theme'));
  closing($('chapters'));
  closing($('labs'));
}
