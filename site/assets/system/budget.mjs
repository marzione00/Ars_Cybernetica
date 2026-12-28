// How much work a program may ask for. Every operation declares its cost before it begins, and a program that would hold
// the page for too long stops with a message. The unit is the comparison of two strings: on a slow computer, about
// fifteen billionths of a second.
import { it } from '../common/i18n.mjs';
import { ProgramError } from './words.mjs';

/** One execution takes a second or two at most. */
export const WORK = 1e8;
/** What the other operations cost, in comparisons. */
export const COST = {
  string: 30, // a string that enters a set
  change: 10, // a bit changed at random
  record: 60, // the outcome of a comparison, which is kept for the drawings
  word: 4, // a word of an equation, worked out once
  link: 60, // a link that is made, or along which a card may pass
  trait: 1.5, // what a trait contributes to the fitness, for each species on which it depends
  place: 0.5, // a place of the game of life, for a generation
  turn: 4, // an eigenvalue, for each square of the species of a community
  search: 6e5, // the search of the holes among 65,536 strings
};

export class Budget {
  constructor(left = WORK) {
    this.left = left;
  }
  spend(amount, line) {
    this.left -= amount;
    if (this.left < 0) throw new ProgramError(it`Il programma richiede troppi calcoli.`, line);
  }
}
