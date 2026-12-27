// The terraces of Themis on the morning after the alarm: the machines of the kitchens stopped, and around them those
// that the alarm has reached afterwards.
import { it } from '../../common/i18n.mjs';
import { grid } from '../../system/network.mjs';
import { Scene } from '../engine/scene.mjs';
import { island } from '../island.mjs';

const [SIDE, STEP, X, Y] = [18, 48, 62, 14];
const KITCHENS = new Set([10, 11, 18, 19]);
const REACHED = new Set([2, 9, 12, 17, 20, 26, 27]);

export function figure() {
  const scene = new Scene(
    it`Una terrazza di Themis: le macchine delle cucine sono ferme, e altre intorno a loro sono state fermate in seguito dagli allarmi`,
  );
  island(scene);
  const { places, links } = grid(40);
  const corner = i => [X + places[i][0] * STEP, Y + places[i][1] * 28];
  const middle = i => corner(i).map(v => v + SIDE / 2);
  for (const [a, b] of links) scene.wire([middle(a), middle(b)], 'etch');
  const order = places
    .map((_, i) => i)
    .sort((a, b) => middle(a)[0] + middle(a)[1] - middle(b)[0] - middle(b)[1]);
  for (const i of order) {
    const [colour, height] = KITCHENS.has(i) ? ['red', 10] : REACHED.has(i) ? ['amber', 16] : ['teal', 24];
    scene.box([...corner(i), 0], [SIDE, SIDE, height], colour);
  }
  const first = set => order.find(i => set.has(i));
  const last = set => order.findLast(i => set.has(i));
  scene.plate([...middle(first(KITCHENS)), 10], [-40, -112], it`cucine ferme`, 'red');
  scene.plate([...middle(last(REACHED)), 16], [70, 110], it`fermate in seguito`, 'amber');
  scene.plate([...middle(order.at(-1)), 24], [-20, 96], it`in funzione`, 'teal');
  return { scene };
}
