// The eight states of three lamps, and where each one leads: some are left for ever, the others return.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** The rules of the three lamps: both the others, either of the others, the contrary of the first. */
const next = ([a, b, c]) => [b & c, a | c, 1 - a];
const name = state => state.join('');
const ALL = Array.from({ length: 8 }, (_, i) => [(i >> 2) & 1, (i >> 1) & 1, i & 1]);
export const LEADS = new Map(ALL.map(state => [name(state), name(next(state))]));
/** The states to which one returns, in order. */
export const RING = (() => {
  let state = '000';
  for (let i = 0; i < 8; i++) state = LEADS.get(state);
  const ring = [state];
  while (LEADS.get(ring.at(-1)) !== state) ring.push(LEADS.get(ring.at(-1)));
  return ring;
})();
const OUTSIDE = [...LEADS.keys()].filter(state => !RING.includes(state));

export function figure() {
  const scene = new Sheet(
    it`Gli otto stati di tre lampade: cinque formano un anello nel quale ciascuno conduce al seguente, e i tre rimanenti vi conducono senza che nulla riporti a loro`,
  );
  const places = new Map();
  RING.forEach((state, i) => {
    const angle = (2 * Math.PI * i) / RING.length - Math.PI / 2;
    places.set(state, [300 + 130 * Math.cos(angle), 150 + 110 * Math.sin(angle)]);
  });
  OUTSIDE.forEach((state, i) => places.set(state, [30 + 250 * (i % 2) * 2.1, 40 + 110 * i]));
  const [W, H] = [62, 32];
  const arrows = new Map(
    [...LEADS].map(([from, to]) => {
      const [[x0, y0], [x1, y1]] = [places.get(from), places.get(to)];
      const length = Math.hypot(x1 - x0, y1 - y0);
      const [u, v] = [(x1 - x0) / length, (y1 - y0) / length];
      const edge = Math.min(W / 2 / Math.abs(u || 1e-9), H / 2 / Math.abs(v || 1e-9)) + 5;
      const ring = RING.includes(from);
      return [
        from,
        scene.arrow(
          [x0 + u * edge, y0 + v * edge],
          [x1 - u * edge, y1 - v * edge],
          `arrow ${ring ? 'blue' : ''}`,
        ),
      ];
    }),
  );
  const cells = new Map(
    [...places].map(([state, [x, y]]) => [
      state,
      scene.cell([x - W / 2, y - H / 2], [W, H], state, RING.includes(state) ? 'blue' : ''),
    ]),
  );
  const steps = [
    it`Tre lampade possono trovarsi in otto stati. La prima si accende se le altre due sono accese, la seconda se almeno una delle altre lo è, la terza se la prima è spenta.`,
    it`Poiché le regole sono fisse, ogni stato ha un solo seguito. La figura delle lampade non ha dunque altra scelta che tornare, prima o poi, a uno stato già visto.`,
    it`Da quel momento si ripete. Qui l’anello comprende ${RING.length} stati, e gli altri ${OUTSIDE.length} vengono abbandonati al primo rintocco.`,
  ];
  const show = (k, t) => {
    arrows.forEach(arrow => arrow.fade(k ? (k === 1 ? t : 1) : 0));
    for (const [state, cell] of cells) cell.fade(k === 2 && OUTSIDE.includes(state) ? 1 - 0.6 * t : 1);
  };
  return { scene, steps, show };
}
