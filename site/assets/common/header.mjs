// The header of every page: the button of the theme and the list of the chapters. The list opens and closes without this
// module, because it is a <details>; here it also closes with Esc, or when the reader goes on elsewhere.
import { $ } from './dom.mjs';
import { themeButton } from './theme-button.mjs';

export function header() {
  themeButton($('theme'));
  const list = $('chapters');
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
