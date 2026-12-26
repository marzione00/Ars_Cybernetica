// Two networks side by side, each with its outbreak and a line of text: for the figures that compare them.
import { svg } from '../../common/dom.mjs';
import { plan } from '../engine/net.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDE, GAP] = [370, 34];

/** cases: { name, network, course }. Each side gives at(day) and write(text). */
export function pair(label, cases) {
  const scene = new Sheet(label);
  const sides = cases.map(({ name, network, course }, i) => {
    const x = i * (WIDE + GAP);
    const { parts, height, at } = plan(network, course, WIDE);
    scene.room([x, -30], [x + WIDE, height + 40]);
    scene.cell([x, 0], [WIDE, height], '', 'board');
    const net = svg('g', { class: 'net', transform: `translate(${x} 0)` }, parts);
    scene.ground.append(net);
    scene.text([x + WIDE / 2, -14], name);
    const told = scene.text([x + WIDE / 2, height + 28], '', 'quiet');
    return { at, write: text => told.write(text) };
  });
  return { scene, sides };
}
/** The first outbreak, among those that begin with successive seeds, that satisfies a condition. */
export function firstOf(make, wanted) {
  for (let seed = 1; ; seed++) {
    const course = make(seed);
    if (wanted(course)) return course;
  }
}
/** The machines struck up to a day. */
export const struckBy = ({ struck }, day) => struck.filter(t => t <= day).length;
