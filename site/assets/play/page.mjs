// What the pages of the laboratories have in common: how they open, their menus and tables, the frames of a drawing that
// moves, and when it has to be made again.
import { $, el } from '../common/dom.mjs';
import { header } from '../common/header.mjs';
import { offline } from '../common/offline.mjs';

const ENOUGH = 60; // pixels: with a smaller change of width a drawing is kept as it is

/** Puts the parts of a page in the place that waits for them. */
export function lay(name, ...parts) {
  header();
  offline();
  $(name).replaceChildren(...parts);
}
/** A labelled menu; options as [value, text], change(value) receives the text of the value. */
export function menu(label, options, change, value) {
  const field = el(
    'select',
    {},
    options.map(([one, text]) => el('option', { value: one, selected: one === value }, text)),
  );
  field.addEventListener('change', () => change(field.value));
  return el('label', { class: 'menu' }, el('span', {}, label), field);
}
/** The first row of a table; an empty text is a column without a name. */
export const heads = names =>
  el(
    'thead',
    {},
    el(
      'tr',
      {},
      names.map(name => (name ? el('th', { scope: 'col' }, name) : el('td'))),
    ),
  );
/** Gives a function that wakes a drawing up: from then on draw(now) is called at every frame, as long as it answers true. */
export function film(draw) {
  let awake = false;
  const frame = now => {
    awake = draw(now);
    if (awake) requestAnimationFrame(frame);
  };
  return () => {
    if (awake) return;
    awake = true;
    requestAnimationFrame(frame);
  };
}
/** Whether a drawing at the top of the page can still be seen: a card should not work for nobody. */
export const inSight = node => node.getBoundingClientRect().bottom > 0;
/** Tells a page that fills the window how much of it the header and the commands at the foot take, whenever it changes. */
export function fill(scene) {
  const parts = { '--head': document.querySelector('.top'), '--dock': scene.querySelector('.dock') };
  const measure = () => {
    for (const [name, part] of Object.entries(parts)) scene.style.setProperty(name, part.offsetHeight + 'px');
  };
  const watch = new ResizeObserver(measure);
  for (const part of Object.values(parts)) watch.observe(part);
  measure();
}
/** dress(): the theme has changed; renew(): room(), the width that a drawing has at its disposal, is no longer the same. */
export function attend({ dress, room, renew }) {
  new MutationObserver(dress).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  let width = room();
  addEventListener('resize', () => {
    if (Math.abs(room() - width) <= ENOUGH) return;
    width = room();
    renew();
  });
}
