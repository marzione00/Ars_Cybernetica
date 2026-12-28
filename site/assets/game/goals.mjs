// What a scenario asks: three goals, which the page calls seals. Each has a name and perhaps some measures, as in
// ['air', 15]. They are won together at the end, and until then the page tells which of them would be.
import { LANDS, colonies, total, warmth } from './rules.mjs';

const person = ({ law }) => law.person;
/** The species of the reader and the one with which it has merged. */
const own = match => [person(match), match.unions[person(match)]].filter(species => species !== null);
const GOALS = {
  /** The island is habitable. */
  alive: ({ over }) => !over || over === 'lasted',
  first: match =>
    match.scores[person(match)] > 0 && match.scores[person(match)] === Math.max(...match.scores),
  /** Every species has some colony. */
  all: match => match.law.present.every(species => total(match, species) > 0),
  /** So many colonies of the species of the reader. */
  many: (match, least) => total(match, person(match)) >= least,
  /** So many territories where it lives, or the one with which it has merged. */
  lands: (match, least) =>
    LANDS.filter(place => own(match).some(species => colonies(match, place, species))).length >= least,
  /** It has merged with a species, and this one is alive. */
  merged: (match, species) => own(match)[1] === species && total(match, species) > 0,
  air: ({ air }, least) => air.oxygen >= least,
  carbon: ({ air }, most) => air.carbon <= most,
  warm: (match, least) => warmth(match) >= least,
  cool: (match, most) => warmth(match) <= most,
  mild: (match, least, most) => warmth(match) >= least && warmth(match) <= most,
  /** The ice has gone. */
  clear: ({ iced }) => !iced,
};
/** Which goals the reader has reached now, by their names; on an island that is lost, none. */
export const held = match =>
  GOALS.alive(match)
    ? match.law.goals.filter(([name, ...measures]) => GOALS[name](match, ...measures)).map(([name]) => name)
    : [];
/** The measures of a goal, if it is one of those of the scenario. */
export const measureOf = ({ goals = [] }, name) => goals.find(([one]) => one === name)?.slice(1);
