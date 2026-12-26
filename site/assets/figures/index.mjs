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
  // An immunity that has been built
  uffici: () => import('./memory/offices.mjs'),
  isole: () => import('./memory/islands.mjs'),
  ciclo: () => import('./memory/cycle.mjs'),
  prova: () => import('./memory/trial.mjs'),
  arrivi: () => import('./memory/gaps.mjs'),
  abitudine: () => import('./memory/habit.mjs'),
  pazienza: () => import('./memory/patience.mjs'),
  vite: () => import('./memory/lives.mjs'),
  ricordo: () => import('./memory/recall.mjs'),
  equilibrio: () => import('./memory/frontier.mjs'),
  incursioni: () => import('./memory/incidents.mjs'),
  // The defence that wounds
  cucine: () => import('./excess/kitchens.mjs'),
  freddo: () => import('./excess/cold.mjs'),
  rarita: () => import('./excess/rarity.mjs'),
  squadra: () => import('./excess/hands.mjs'),
  valli: () => import('./excess/valleys.mjs'),
  ritorno: () => import('./excess/loop.mjs'),
  innesco: () => import('./excess/kindling.mjs'),
  scintilla: () => import('./excess/spark.mjs'),
  freno: () => import('./excess/brake.mjs'),
  scaglioni: () => import('./excess/waves.mjs'),
  minuti: () => import('./excess/minutes.mjs'),
  // Running to stay in the same place
  corsa: () => import('./chase/pair.mjs'),
  sopravvivenza: () => import('./chase/survival.mjs'),
  riscritta: () => import('./chase/rewritten.mjs'),
  finestre: () => import('./chase/windows.mjs'),
  inseguimento: () => import('./chase/orbit.mjs'),
  stagno: () => import('./chase/pond.mjs'),
  legami: () => import('./chase/links.mjs'),
  terreno: () => import('./chase/ground.mjs'),
  corse: () => import('./chase/runs.mjs'),
  arresto: () => import('./chase/halt.mjs'),
  altezza: () => import('./chase/heights.mjs'),
  mosse: () => import('./chase/moves.mjs'),
};
export const NAMES = Object.keys(FIGURES);

/** The figure with that name: { scene, steps, show }. */
export const drawn = async name => (await FIGURES[name]()).figure();
