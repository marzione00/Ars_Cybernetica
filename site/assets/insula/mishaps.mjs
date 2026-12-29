// What can befall the island: a lava flow, a fire, a storm, an insecticide.
import { spray } from './pests.mjs';
import { STEPS, ignite } from './plants.mjs';
import { BARE, OAK } from './species.mjs';

const FELLED = 0.35; // of the oaks, by a storm
const HOT = 3 * STEPS; // seasons that the lava takes to cool
const [WIDE, WIDER] = [2.6, 0.13]; // columns on each side of the middle of a flow, and how many more for each one of its way

/** A lava flow from the mouth to the sea, on a side; what was there is gone, and the rock is new. */
function lava(world) {
  const { land, random, plant, mass, soil, pest, nests } = world;
  const angle = random.share() * 2 * Math.PI;
  const [u, v] = [Math.cos(angle), Math.sin(angle)];
  const from = land.list[land.mouth[0]];
  for (const k of land.grown) {
    const [x, z] = [land.list[k].x - from.x, land.list[k].z - from.z];
    const along = x * u + z * v;
    const aside = Math.abs(x * v - z * u + 2.2 * Math.sin(along * 0.4));
    if (along < 0 || aside > WIDE + along * WIDER) continue;
    [plant[k], mass[k], soil[k], pest[k]] = [BARE, 0, 0, 0];
    world.lava[k] = HOT;
    nests.delete(k);
  }
  const alive = ({ k }) => !world.lava[k];
  world.goats = world.goats.filter(alive);
  world.dogs = world.dogs.filter(alive);
}
function fire(world, at) {
  const { grown } = world.land;
  world.burnt += ignite(world, at ?? grown[world.random.below(grown.length)]);
}
function storm({ land, random, plant, mass }) {
  for (const k of land.grown)
    if (plant[k] === OAK && random.share() < FELLED) [plant[k], mass[k]] = [BARE, 0];
}
/** Each one is given the world, and the place that the reader has touched, if there is one. */
export const MISHAPS = {
  ...{ lava, fire, storm },
  spray(world) {
    world.insects.fill(0);
    spray(world);
  },
};
