// The insects and the spiders of the island: sixty species that come from the coast and disappear one by one, as on the
// mangrove islets of Florida (chapter 13). They are not drawn; their number is.
export const POOL = 60;
const [REACH, LOSS] = [0.25, 0.1]; // probabilities in a year, near the coast and on an island that is all green
const NEAR = 45; // kilometres: at this distance the arrivals are about a third

export const reachOf = distance => REACH * Math.exp(-distance / NEAR);
/** The smaller and barer the island, the sooner a species is lost. */
export const lossOf = (green, places) => Math.min(0.6, LOSS / Math.max(0.02, (green * places) / 1500) ** 0.5);
export function visit(world, green) {
  const { insects, random, distance, land } = world;
  const [come, go] = [reachOf(distance), lossOf(green, land.grown.length)];
  for (let i = 0; i < POOL; i++) {
    if (insects[i]) {
      if (random.share() < go) insects[i] = 0;
    } else if (green > 0.01 && random.share() < come) insects[i] = 1;
  }
}
/** Where arrivals and losses balance. */
export function balance(world, green) {
  const [come, go] = [reachOf(world.distance), lossOf(green, world.land.grown.length)];
  return green > 0.01 ? (POOL * come) / (come + go) : 0;
}
