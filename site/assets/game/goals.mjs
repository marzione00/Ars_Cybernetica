// What a scenario asks: three seals. An island that is still habitable, an air that everybody can breathe, and the first
// place among the species. They are won together at the end, and until then the page tells which of them would be.
export const SEALS = ['alive', 'air', 'first'];
const HELD = {
  alive: ({ over }) => !over || over === 'lasted',
  air: ({ air, law }) => air.oxygen >= law.breathable,
  first: ({ scores, law }) => scores[law.person] > 0 && scores[law.person] === Math.max(...scores),
};
/** Which seals the reader holds now; on an island that is lost, none. */
export const held = match => SEALS.filter(name => HELD.alive(match) && HELD[name](match));
