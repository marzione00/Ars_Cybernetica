// A slider with its name and its value; write() moves it from outside.
import { el } from '../common/dom.mjs';

export function slider({ label, min, max, step, value, show, change }) {
  const out = el('output', {}, show(value));
  const field = el('input', { type: 'range', min, max, step, value });
  field.addEventListener('input', () => {
    out.textContent = show(Number(field.value));
    change(Number(field.value));
  });
  const node = el('label', { class: 'slider' }, el('span', {}, label), field, out);
  node.write = v => {
    field.value = v;
    out.textContent = show(v);
  };
  return node;
}
