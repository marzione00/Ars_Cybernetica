// The figures by name, as the chapters call them. Each one is loaded when a page shows it, and returns
// { scene, steps, show }: see engine/player.mjs.
const FIGURES = {
  // Self and nonself
  anfitrite: () => import('./immunity/ship.mjs'),
  stampo: () => import('./immunity/template.mjs'),
  forme: () => import('./immunity/space.mjs'),
  confronto: () => import('./immunity/matching.mjs'),
  selezione: () => import('./immunity/maturation.mjs'),
  costo: () => import('./immunity/cost.mjs'),
  lacuna: () => import('./immunity/holes.mjs'),
  finestra: () => import('./immunity/window.mjs'),
  pericolo: () => import('./immunity/danger.mjs'),
  contraddizione: () => import('./immunity/contradiction.mjs'),
};
export const NAMES = Object.keys(FIGURES);

/** The figure with that name: { scene, steps, show }. */
export const drawn = async name => (await FIGURES[name]()).figure();
