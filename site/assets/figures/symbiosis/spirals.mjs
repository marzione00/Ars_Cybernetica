// The ring of messages on a sheet where each helps only its neighbours: waves that turn, a parasite that they push away,
// and what is lost if the sheet is stirred. The moments are calculated when they are asked for.
import { svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HIGH, Leaf, MESSAGES, WIDE } from './messages.mjs';

const SEED = 18;
const COLOURS = ['teal', 'blue', 'green', 'amber', 'red', 'violet', 'intruder'];
const [ACROSS, DOWN] = [4.8, 4.2]; // the measures of a place on the drawing
export const [STIRRED, FORMED, ENTERED, ENDED] = [200, 500, 560, 800];
const EVERY = 10;

/** The sheet at a moment, a multiple of EVERY; those before it are calculated once, and kept. stirred: everybody meets
 *  everybody, and no parasite comes. */
export function film({ seed = SEED, stirred = false } = {}) {
  const leaf = new Leaf(seed);
  const kept = [leaf.places.slice()];
  let now = 0;
  return moment => {
    for (; now < moment; now++) {
      if (now === FORMED && !stirred) leaf.invade();
      leaf.step(stirred);
      if ((now + 1) % EVERY === 0) kept.push(leaf.places.slice());
    }
    return kept[moment / EVERY];
  };
}
/** The places of each message as one line, made of strokes along the rows. */
function strokes(places) {
  const lines = COLOURS.map(() => []);
  for (let y = 0; y < HIGH; y++)
    for (let x = 0; x < WIDE;) {
      const who = places[y * WIDE + x];
      let end = x + 1;
      while (end < WIDE && places[y * WIDE + end] === who) end++;
      if (who) lines[who - 1].push(`M${x + (y % 2) / 2} ${y}h${end - x}`);
      x = end;
    }
  return lines.map(list => list.join(''));
}

export function figure() {
  const scene = new Sheet(
    it`Un foglio di piccole caselle, colorate secondo il messaggio che le occupa; da una disposizione a caso si formano onde a spirale, che respingono una macchia di parassiti`,
  );
  scene.room([0, 0], [(WIDE + 0.5) * ACROSS, HIGH * DOWN]);
  const layers = COLOURS.map(colour => {
    const path = svg('path', { transform: `translate(0 ${DOWN / 2}) scale(${ACROSS} ${DOWN})` });
    scene.add(new scene.Part(scene, `cells ${colour}`, path));
    return path;
  });
  scene.key(
    [0, HIGH * DOWN + 14],
    [['intruder', it`parassita; gli altri colori sono i ${whole(MESSAGES)} messaggi`]],
  );
  const [sheet, vessel] = [film(), film({ stirred: true })];
  const steps = [
    it`Sei messaggi sono sparsi a caso su un foglio. Ognuno aiuta la copia del seguente, se gli sta accanto. I posti vuoti vengono occupati dalle copie dei vicini.`,
    it`Se il foglio viene rimescolato di continuo ognuno incontra chiunque. In pochi istanti l’anello si spezza, anche senza parassiti, e un messaggio occupa quasi tutto il posto.`,
    it`Si ricomincia, e ognuno resta fra i propri vicini. Dopo ${whole(FORMED)} istanti i messaggi si sono disposti in onde. Ogni colore avanza dove si trova quello che lo aiuta, e dove le onde si avvolgono si forma una spirale.`,
    it`Una macchia di parassiti, che ricevono un quinto di aiuto in più e non ne danno, entra nel mezzo del foglio e si allunga fra le onde.`,
    it`Le onde continuano a nascere dal centro delle spirali e spingono la macchia lontano. Il parassita consuma il messaggio che lo aiuta, resta senza sostegno e scompare.`,
  ];
  const spans = [
    [sheet, 0, 0],
    [vessel, 0, STIRRED],
    [sheet, 0, FORMED],
    [sheet, FORMED, ENTERED],
    [sheet, ENTERED, ENDED],
  ];
  const show = (k, t) => {
    const [at, from, to] = spans[k];
    const places = at(EVERY * Math.round((from + (to - from) * t) / EVERY));
    strokes(places).forEach((line, i) => layers[i].setAttribute('d', line));
  };
  return { scene, steps, show };
}
