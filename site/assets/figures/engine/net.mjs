// The drawing of a network of machines, for the figures and for the workshop: each machine in its state on a given day,
// with the links along which the card has passed.
import { svg } from '../../common/dom.mjs';
import { round } from './space.mjs';

const MARGIN = 16;

function stateOf({ network, struck, cleaned }, machine, day) {
  if (network.shielded.has(machine)) return 'shielded';
  if (cleaned[machine] <= day) return 'found';
  return struck[machine] <= day ? 'carrying' : 'well';
}
/** { parts, height, at(day) }: what is drawn in a given width. Without an outbreak the machines only stand there. */
export function plan({ places, links, neighbours, shielded }, outbreak, width) {
  const [columns, rows] = [0, 1].map(k => Math.max(...places.map(place => place[k])) + 1);
  const step = (width - 2 * MARGIN) / Math.max(1, columns - 1);
  const spot = i => places[i].map(v => round(MARGIN + v * step));
  const line = list => list.map(([a, b]) => `M${spot(a).join(' ')}L${spot(b).join(' ')}`).join('');
  // A machine with many links is larger, so that it can be found at a glance.
  const mean = (2 * links.length) / places.length || 1;
  const radius = i => step * Math.min(0.62, 0.2 * Math.sqrt(Math.max(1, neighbours[i].length / mean)));
  const passed = svg('path', { class: 'passed', d: '' });
  const dots = places.map((_, i) => {
    const [cx, cy] = spot(i);
    return svg('circle', { cx, cy, r: round(radius(i)), class: shielded.has(i) ? 'shielded' : 'well' });
  });
  const at = day => {
    dots.forEach((dot, i) => {
      const state = stateOf(outbreak, i, day);
      if (dot.getAttribute('class') !== state) dot.setAttribute('class', state);
    });
    const taken = outbreak.from.flatMap((by, i) => (by >= 0 && outbreak.struck[i] <= day ? [[by, i]] : []));
    passed.setAttribute('d', line(taken));
  };
  return {
    parts: [svg('path', { class: 'links', d: line(links) }), passed, ...dots],
    height: Math.round(2 * MARGIN + step * (rows - 1)),
    at: outbreak ? at : () => {},
  };
}
