// A slider with its name and its value.
import { el } from '../common/dom.mjs';

export function slider({ label, min, max, step, value, show, change }) {
  const out = el('output', {}, show(value));
  const field = el('input', { type: 'range', min, max, step, value });
  field.addEventListener('input', () => {
    out.textContent = show(Number(field.value));
    change(Number(field.value));
  });
  return el('label', { class: 'slider' }, el('span', {}, label), field, out);
}
