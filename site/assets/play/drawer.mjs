// The panels that stand over a scene, one at a time. On a narrow screen a panel covers the drawing, and touching its
// name again closes it.
import { el, tabs } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';

/** parts: [id, name, what is inside]. It gives the node, and open(id), which shows a panel. */
export function drawer(scene, parts) {
  const list = el(
    'div',
    { class: 'tabs', role: 'tablist', 'aria-label': it`Strumenti` },
    parts.map(([id, name]) =>
      el('button', { type: 'button', role: 'tab', id: 'tab-' + id, 'aria-controls': 'panel-' + id }, name),
    ),
  );
  const panels = parts.map(([id, , inside]) =>
    el(
      'div',
      { role: 'tabpanel', id: 'panel-' + id, 'aria-labelledby': 'tab-' + id, tabindex: '0', hidden: true },
      inside,
    ),
  );
  let shown = null;
  const choose = tabs(list, id => {
    scene.classList.toggle('closed', shown === id && !scene.classList.contains('closed'));
    shown = id;
    for (const panel of panels) panel.hidden = panel.id !== id.replace('tab', 'panel');
  });
  return { node: el('div', { class: 'drawer' }, list, panels), open: id => choose('tab-' + id) };
}
