// A figure of a page begins to move: the drawing that the page carries gives its place to a player.
import { Player } from './engine/player.mjs';
import { drawn } from './index.mjs';

/** place: the <figure data-figure="…"> of the page. It gives back the player, or nothing for a figure that has no steps. */
export async function move(place) {
  const figure = await drawn(place.dataset.figure);
  if (!figure.steps) return null;
  const player = new Player(figure, place.querySelector('figcaption'));
  player.node.id = place.id;
  place.replaceWith(player.node);
  return player;
}
