// The terraces of Themis with their machines, joined by the exchange of the cards, on a day when some carry a copy.
import { it } from '../../common/i18n.mjs';
import { generator } from '../../system/random.mjs';
import { grid } from '../../system/network.mjs';
import { outbreak } from '../../system/outbreak.mjs';
import { Scene } from '../engine/scene.mjs';
import { island } from '../island.mjs';

const [SIDE, STEP, X, Y] = [18, 48, 62, 14];
const DAY = 9;

export function figure() {
  const scene = new Scene(
    it`Le terrazze di Themis con quaranta macchine collegate fra loro: alcune portano una copia della scheda, altre sono state ripulite, le altre non sono mai state raggiunte`,
  );
  island(scene);
  const network = grid(40);
  const { struck, cleaned, from } = outbreak(network, 1, { spread: 0.3, find: 0.12 }, generator(33));
  const corner = i => [X + network.places[i][0] * STEP, Y + network.places[i][1] * 28];
  const middle = i => corner(i).map(v => v + SIDE / 2);
  for (const [a, b] of network.links) scene.wire([middle(a), middle(b)], 'etch');
  from.forEach((by, i) => {
    if (by >= 0 && struck[i] <= DAY) scene.wire([middle(by), middle(i)], 'curve red');
  });
  // From the back to the front, so that a machine never covers the one before it.
  const order = network.places
    .map((_, i) => i)
    .sort((a, b) => middle(a)[0] + middle(a)[1] - middle(b)[0] - middle(b)[1]);
  for (const i of order) {
    const state = cleaned[i] <= DAY ? 'amber' : struck[i] <= DAY ? 'red' : 'teal';
    scene.box([...corner(i), 0], [SIDE, SIDE, state === 'teal' ? 12 : 24], state);
  }
  const one = (wanted, last) => {
    const list = order.filter(wanted);
    return [...middle(last ? list.at(-1) : list[0]), 24];
  };
  scene.plate(
    one(i => struck[i] > DAY),
    [-60, -58],
    it`mai raggiunta`,
    'teal',
  );
  scene.plate(
    one(i => cleaned[i] <= DAY),
    [96, -70],
    it`scoperta e ripulita`,
    'amber',
  );
  scene.plate(
    one(i => struck[i] <= DAY && cleaned[i] > DAY, true),
    [40, 128],
    it`porta una copia`,
    'red',
  );
  return { scene };
}
