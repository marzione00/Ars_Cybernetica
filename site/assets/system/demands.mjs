// What the functions of the language ask of what they receive.
import { it } from '../common/i18n.mjs';
import { ProgramError } from './words.mjs';

export const stop = (message, line, hint) => {
  throw new ProgramError(message, line, hint);
};
export function whole(value, least, most, what, line) {
  if (!Number.isInteger(value) || value < least || value > most)
    stop(it`${what} deve essere un numero intero fra ${least} e ${most}.`, line);
  return value;
}
export function between(value, least, most, what, line) {
  if (!(value >= least && value <= most))
    stop(it`${what} deve essere compreso fra ${least} e ${most}.`, line);
  return value;
}
