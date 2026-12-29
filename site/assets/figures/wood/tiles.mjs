// Two tiles hung from a dock (Sutherland, 1974): the same water, and two communities, according to who found the tile
// empty. The young of every species keep arriving, and settle only where there is room.
import { it } from '../../common/i18n.mjs';
import { generator } from '../../system/random.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [ACROSS, DOWN, SIZE] = [11, 11, 12];
const APART = 300; // between the left edges of the two tiles
const middle = (tile, i) => {
  const [column, row] = [i % ACROSS, Math.floor(i / ACROSS)];
  return [tile * APART + (column + (row % 2) / 2) * SIZE * Math.sqrt(3), row * SIZE * 1.5];
};
const hexagon = ([x, y]) =>
  Array.from({ length: 6 }, (_, k) => {
    const angle = (Math.PI / 3) * k + Math.PI / 6;
    return [x + SIZE * 0.94 * Math.cos(angle), y + SIZE * 0.94 * Math.sin(angle)];
  });
/** The order in which the places of a tile are taken: from some first settlers to what is around them. */
function spreading(seed) {
  const random = generator(seed);
  const first = Array.from({ length: 5 }, () => middle(0, random.below(ACROSS * DOWN)));
  const far = i => {
    const [x, y] = middle(0, i);
    return Math.min(...first.map(([a, b]) => Math.hypot(a - x, b - y))) + 14 * random.share();
  };
  const reach = Array.from({ length: ACROSS * DOWN }, (_, i) => far(i));
  const most = Math.max(...reach);
  return reach.map(one => one / most);
}

export function figure() {
  const scene = new Sheet(
    it`Due mattonelle immerse nella stessa acqua in stagioni diverse: la prima si copre di ascidie, la seconda di briozoi, e nessuna delle due specie riesce poi a posarsi sulla mattonella dell’altra`,
  );
  const HUES = ['teal', 'amber'];
  const boards = [0, 1].map(tile =>
    Array.from({ length: ACROSS * DOWN }, (_, i) => scene.tile(hexagon(middle(tile, i)), '')),
  );
  const order = [spreading(3), spreading(12)];
  const wide = (ACROSS - 0.5) * SIZE * Math.sqrt(3);
  [it`immersa in primavera`, it`immersa a fine estate`].forEach((name, tile) =>
    scene.text([tile * APART + wide / 2, -30], name, 'strong'),
  );
  // The young of the other species, which arrive and find no room.
  const young = [0, 1].map(tile =>
    Array.from({ length: 6 }, (_, i) => {
      const [x] = middle(tile, i * 2);
      return scene.ring([x, -14], 5, HUES[1 - tile]);
    }),
  );
  const low = DOWN * SIZE * 1.5 + 12;
  scene.key(
    [0, low],
    [
      ['teal', it`ascidie`],
      ['amber', it`briozoi`],
      ['', it`mattonella libera`],
    ],
  );
  const steps = [
    it`Le mattonelle appese in primavera sono raggiunte dalle larve di un’ascidia, che finisce per ricoprirle.`,
    it`Quelle appese a fine estate sono raggiunte da un briozoo, un animale che forma croste. L’acqua e il molo sono gli stessi.`,
    it`Le larve di entrambe le specie continuano ad arrivare su tutte le mattonelle, e non trovano dove posarsi. Ogni comunità si conserva perché occupa già lo spazio.`,
  ];
  const show = (k, t) => {
    boards.forEach((places, tile) =>
      places.forEach((place, i) => {
        const share = tile < k ? 1 : tile === k ? t : 0;
        place.colour(order[tile][i] <= share && share ? HUES[tile] : '');
      }),
    );
    young.forEach(list =>
      list.forEach((ring, i) => {
        const fall = Math.max(0, Math.min(1, 1.6 * t - 0.1 * i));
        ring.shift([0, k === 2 ? 10 * Math.sin(Math.PI * fall) : 0]).fade(k === 2 ? 1 : 0);
      }),
    );
  };
  return { scene, steps, show };
}
