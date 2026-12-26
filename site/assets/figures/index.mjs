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
  // The threshold of contagion
  ponti: () => import('./contagion/ship.mjs'),
  stima: () => import('./contagion/estimate.mjs'),
  discendenza: () => import('./contagion/descent.mjs'),
  bilancio: () => import('./contagion/balance.mjs'),
  esaurimento: () => import('./contagion/exhaustion.mjs'),
  grandezza: () => import('./contagion/size.mjs'),
  vicinanza: () => import('./contagion/nearness.mjs'),
  depositi: () => import('./contagion/depots.mjs'),
  segnale: () => import('./contagion/signal.mjs'),
  incidente: () => import('./contagion/incident.mjs'),
};
export const NAMES = Object.keys(FIGURES);

/** The figure with that name: { scene, steps, show }. */
export const drawn = async name => (await FIGURES[name]()).figure();
