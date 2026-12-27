// What a story says, in words: how long the planet has been habitable, what ended it, what lived there.
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';
import { AGE, COLD, HOT } from './model.mjs';

const thousands = millions => number(millions / 1000, 2);
/** How many times the planet has passed from a habitable temperature to the ice. */
export const freezings = moments =>
  moments.filter(({ warmth }, i) => i && warmth < COLD && moments[i - 1].warmth >= COLD).length;
/** The last moment at which something was alive, in millions of years. */
const until = (moments, name) => moments.findLast(one => one[name])?.time ?? 0;

function cause({ rocks }, { moments, habitable }) {
  const last = moments.at(-1).warmth;
  const times = freezings(moments);
  if (!habitable)
    return it`Il pianeta è rimasto gelato dal principio alla fine. Alla luce di una stella giovane manca il riparo del gas dei vulcani.`;
  if (last > HOT)
    return rocks
      ? it`Il pianeta si è scaldato oltre ogni limite, perché i vulcani danno più gas di quanto le rocce riescano a consumare.`
      : it`Il gas dei vulcani si accumula, perché nulla lo consuma, e il pianeta si scalda oltre ogni limite.`;
  if (times > 1)
    return it`Il ghiaccio ha coperto il pianeta ${whole(times)} volte. Ogni volta le rocce sepolte hanno smesso di consumare il gas dei vulcani, che accumulandosi lo ha liberato.`;
  if (times === 1)
    return it`Il ghiaccio ha coperto il pianeta una volta, e il gas dei vulcani lo ha liberato.`;
  return it`Il pianeta non è mai uscito dalla fascia. Le rocce consumano più gas quando fa caldo e meno quando fa freddo, mentre la stella cresce.`;
}
function lives({ microbes, daisies }, { moments }) {
  const said = [];
  if (microbes) {
    const time = until(moments, 'moss');
    said.push(
      time < AGE
        ? it`I microbi sono scomparsi dopo ${thousands(time)} miliardi di anni.`
        : it`I microbi sono ancora vivi.`,
    );
  }
  if (daisies) {
    const time = until(moments, 'flowers');
    said.push(
      time < AGE
        ? it`Le margherite sono scomparse dopo ${thousands(time)} miliardi di anni.`
        : it`Le margherite sono ancora vive.`,
    );
  }
  return said;
}
/** The sentences that close a story. */
export const verdict = (choice, told) =>
  [
    it`Abitabile per ${thousands(told.habitable)} miliardi di anni su ${thousands(AGE)}.`,
    cause(choice, told),
    ...lives(choice, told),
  ].join(' ');
