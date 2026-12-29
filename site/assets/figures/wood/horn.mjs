// The wood of Princeton in the table of Horn (1975): generation after generation of trees, from a wood of birches alone
// and from one of beeches alone. The two become the same.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { BEECH, BIRCH, MAPLE, distance, generations } from './model.mjs';

const COUNT = 8; // generations
const [W, GAP, TALL] = [46, 14, 118];
const WOODS = [BIRCH, BEECH].map(first => generations(first, COUNT));
/** The eleven species in four groups: birches with aspens, the others, the maple, the beech. */
const groups = wood => {
  const [light, maple, beech] = [wood[0] + wood[BIRCH], wood[MAPLE], wood[BEECH]];
  return [light, 1 - light - maple - beech, maple, beech];
};
const HUES = ['amber', 'green', 'red', 'teal'];
export const APART = WOODS[0].map((wood, g) => distance(wood, WOODS[1][g]));
export const LAST = WOODS.map(list => groups(list.at(-1)));

export function figure() {
  const scene = new Sheet(
    it`La composizione di un bosco per otto generazioni di alberi, partendo da sole betulle e partendo da soli faggi: le due serie di colonne diventano uguali, con metà di faggi`,
  );
  const rows = WOODS.map((list, row) => {
    const top = row * (TALL + 56);
    scene.text([0, top - 12], row ? it`all’inizio soltanto faggi` : it`all’inizio soltanto betulle`, 'start');
    return list.map((wood, g) => {
      let y = top + TALL;
      const x = g * (W + GAP);
      const parts = groups(wood).map((share, i) => {
        const h = share * TALL;
        y -= h;
        return scene.tile(
          [
            [x, y],
            [x + W, y],
            [x + W, y + h],
            [x, y + h],
          ],
          HUES[i],
        );
      });
      if (row) scene.text([x + W / 2, top + TALL + 21], whole(g), 'quiet');
      return parts;
    });
  });
  const base = 2 * TALL + 56;
  scene.text([COUNT * (W + GAP) + W, base + 44], it`generazioni di alberi`, 'end');
  scene.key(
    [0, base + 56],
    [
      ['amber', it`betulla e pioppo`],
      ['green', it`sassofrasso, querce, noci e altri`],
      ['red', it`acero rosso`],
      ['teal', it`faggio`],
    ],
  );
  const steps = [
    it`Sotto le betulle non crescono giovani betulle. Nella prima generazione prevale il sassofrasso, poi l’acero, poi il faggio, il solo che si rinnovi abbondantemente sotto la propria ombra.`,
    it`Un bosco di soli faggi si arricchisce. In ogni generazione una parte dei faggi viene sostituita da aceri, tulipifere e altre specie.`,
    it`Dopo cinque generazioni i due boschi differiscono ancora per il ${whole(100 * APART[5])}% degli alberi, dopo otto per il ${whole(100 * APART[8])}%. In entrambi il faggio ne occupa circa la metà.`,
  ];
  const show = (k, t) => {
    rows.forEach((columns, row) =>
      columns.forEach((parts, g) => {
        const seen = row < k ? 1 : row === k ? (g <= t * COUNT + 0.01 ? 1 : 0) : 0;
        parts.forEach(part => part.fade(k === 2 && g < 5 ? 0.3 : seen));
      }),
    );
  };
  return { scene, steps, show };
}
