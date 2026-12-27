// Small services worked out on the spot, for the figures that follow single detectors.
import { generator } from '../../system/random.mjs';
import { service } from '../../system/office.mjs';
import { randomStrings } from '../../system/strings.mjs';

/** The service of an office of so many places before the sixty cards of the island and ten strangers that come back. */
export function board({ places, days, seed = 6, rate = 0.3, kept = Math.round(places / 8) }) {
  const random = generator(seed);
  const own = randomStrings(60, 16, random);
  const cards = randomStrings(10, 16, random).filter(card => !own.includes(card));
  return service(
    { n: places, r: 8, trial: 4, life: 14, threshold: 1, places: kept },
    { own, length: 16, copies: 0.5, renewal: 0, visits: [{ cards, rate, copies: 5 }] },
    days,
    random,
  );
}
