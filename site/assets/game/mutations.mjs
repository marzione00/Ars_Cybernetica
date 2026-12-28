// What a species may acquire in the course of a scenario: at some turns each one is offered three mutations, and keeps
// what it chooses for the rest of the match. A few of them are there from the beginning, as the talent of a species.
import { generator } from '../system/random.mjs';

/** The cards that are offered. */
export const MUTATIONS = [
  'catalase', // oxygen does not harm it
  'pigment', // it bears the cold
  'thrift', // it is content with little food
  'biofilm', // viruses do not find it
  'flagellum', // it spreads two territories away
  'anchor', // nobody takes its place
  'division', // its colonies multiply more easily
  'builder', // the first territory where it spreads becomes its own ground
];
/** The talents, which are not offered: 'bloom' spreads three colonies instead of two, 'spores' survive in the mud, 'mat'
 *  lives well on every ground, 'roaming' spreads two territories away. */
export const OFFERED = 3;

export const has = (match, species, trait) => match.traits?.[species].includes(trait) ?? false;
/** The mutations among which a species chooses at a turn: always the same, for the same island. */
export function offers(match, species) {
  const random = generator(match.seed * 977 + match.turn * 31 + species);
  const useless = {
    catalase: !match.law.poison.of.includes(species),
    flagellum: has(match, species, 'roaming'),
  };
  const free = MUTATIONS.filter(one => !has(match, species, one) && !useless[one]);
  return Array.from({ length: OFFERED }, () => free.splice(random.below(free.length), 1)[0]);
}
export const acquired = (match, species, trait) => ({
  ...match,
  traits: match.traits.with(species, [...match.traits[species], trait]),
});
