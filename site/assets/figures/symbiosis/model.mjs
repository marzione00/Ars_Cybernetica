// The models of chapter 10: how hard a guest presses its host, how an infection becomes indispensable, and how far the
// refuse of one trade is the food of another.

// ---- A guest that may be inherited or caught
export const GIFT = 0.5; // what a guest gives its host, in the units of the host's growth
const WEIGHT = 1; // what it costs to be pressed with all its strength
/** The gain of a guest that presses with strength a, when a share v of its new hosts are children of the old one. */
export const gain = (a, v) => v * (GIFT - WEIGHT * a) + (1 - v) * Math.log(a);
/** The strength that spreads best: the more it is inherited, the milder. */
export const best = v => (v === 0 ? 1 : Math.min(1, (1 - v) / (WEIGHT * v)));
/** What the host has from it, gift less harm. */
export const profit = v => GIFT - WEIGHT * best(v);
/** The share of inheritance beyond which the host gains. */
export const BORDER = WEIGHT / (WEIGHT + GIFT);

// ---- An infection that becomes indispensable
export const [EDGE, SLIP] = [0.06, 1e-5]; // the advantage of an amoeba without the gene; how often one loses it
/** The share of amoebae that have lost the gene, generation after generation: x' = EDGE x (1 - x) + SLIP (1 - x). */
export function lost(generations) {
  // The solution of the equation, from zero.
  const grown = Math.exp((EDGE + SLIP) * generations);
  return (SLIP * (grown - 1)) / (EDGE + SLIP * grown);
}

// ---- Two trades that live on each other's refuse
const [MAKE, BURN, DEATH] = [1, 1, 0.1];
/** The course of a sealed jar: plants p, eaters r, and the share of the carbon that is still in the air. */
export function jar({ eaters = 0.02, days = 120, step = 0.05 } = {}) {
  let [air, plants, animals, refuse, turned] = [1, 0.02, eaters, 0, 0];
  const list = [];
  for (let i = 0; i * step <= days; i++) {
    if (i % 20 === 0) list.push({ t: i * step, air, plants, animals, refuse, turned });
    const [grown, eaten] = [MAKE * plants * air, BURN * animals * refuse];
    const breath = 0.6 * eaten + 0.02 * animals;
    plants += step * (grown - DEATH * plants);
    animals += step * (0.4 * eaten - 0.1 * animals);
    refuse += step * (DEATH * plants - eaten + 0.08 * animals);
    air += step * (breath - grown);
    turned += step * grown;
  }
  return list;
}
