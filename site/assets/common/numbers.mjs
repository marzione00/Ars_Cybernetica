// Numbers as they are written in the language of the page: thousands always apart (1.218 in Italian, 1,218 in English)
// and a true minus sign.
import { LOCALE } from './i18n.mjs';

const formats = new Map();
export function number(value, digits = 3) {
  if (!formats.has(digits))
    formats.set(
      digits,
      new Intl.NumberFormat(LOCALE, { maximumFractionDigits: digits, useGrouping: 'always' }),
    );
  const shown = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return formats.get(digits).format(shown).replace('-', '−');
}
export const percent = (value, digits = 1) => number(value * 100, digits) + '%';
export const whole = value => number(value, 0);
