// The third greenhouse with the frost that climbs on its panes, under a pale sun.
import { it } from '../../common/i18n.mjs';
import { Scene } from '../engine/scene.mjs';
import { island } from '../island.mjs';

const [X, Y, W, D, H, TOP] = [130, 34, 210, 92, 58, 92];
const FROST = 26; // how high the frost has reached

export function figure() {
  const scene = new Scene(
    it`La terza serra di Themis: una casa di vetro la cui parte inferiore è coperta di brina, con un sole pallido basso sull’orizzonte`,
  );
  island(scene);
  const foot = [
    [X, Y],
    [X + W, Y],
    [X + W, Y + D],
    [X, Y + D],
  ];
  const wire = (points, name = 'curve') => scene.wire(points, name);
  // The panes covered with frost: those that face the reader.
  for (const [a, b] of [
    [foot[1], foot[2]],
    [foot[2], foot[3]],
  ])
    scene.tile(
      [
        [...a, 0],
        [...b, 0],
        [...b, FROST],
        [...a, FROST],
      ],
      'teal',
    );
  for (const z of [0, H]) wire([...foot, foot[0]].map(([a, b]) => [a, b, z]));
  for (const [a, b] of foot)
    wire([
      [a, b, 0],
      [a, b, H],
    ]);
  const ridge = [
    [X, Y + D / 2, TOP],
    [X + W, Y + D / 2, TOP],
  ];
  wire(ridge);
  wire([[X, Y, H], ridge[0], [X, Y + D, H]]);
  wire([[X + W, Y, H], ridge[1], [X + W, Y + D, H]]);
  for (let k = 1; k < 6; k++)
    wire(
      [
        [X + (W * k) / 6, Y + D, 0],
        [X + (W * k) / 6, Y + D, H],
      ],
      'track',
    );
  scene.ball([436, 30, 70], 14, 'amber');
  scene.plate([X + W / 2, Y + D, FROST], [-110, 90], it`brina`, 'teal');
  scene.plate([436, 30, 84], [40, -40], it`sole pallido`, 'amber');
  return { scene };
}
