// The chase between the offices and the cards: the two shares go round, and their mean is the centre.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { chase, passing, turn } from './model.mjs';

const COURSE = chase();
export const DAYS = turn(COURSE);
const ROUND = COURSE.filter(({ t }) => t <= DAYS);
const MOST = Math.max(...ROUND.map(({ h, p }) => passing(h, p)));

export function figure() {
  const scene = new Sheet(
    it`La quota degli uffici che guardano a sinistra e quella delle schede scritte contro di loro percorrono un’orbita chiusa intorno al punto in cui valgono entrambe la metà`,
  );
  const at = plot(
    scene,
    {
      x: [0, 1, it`uffici che guardano a sinistra`],
      y: [0, 1, it`schede scritte contro di loro`],
      width: 420,
      height: 320,
    },
    { x: [0, 0.5, 1].map(v => [v, percent(v)]), y: [0, 0.5, 1].map(v => [v, percent(v)]) },
  );
  scene.wire([...ROUND.map(({ h, p }) => at([h, p])), at([ROUND[0].h, ROUND[0].p])], 'track dashed');
  const done = scene.wire([at([0.8, 0.5])], 'curve blue');
  const centre = scene.ring(at([0.5, 0.5]), 6, 'teal');
  const state = scene.ring([0, 0], 9, 'amber lit');
  const told = scene.text([470, 150], '', 'start');
  scene.room([740, 150]);
  const steps = [
    it`All’inizio l’ottanta per cento delle isole dell’arcipelago guarda la metà sinistra di una scheda. Chi scrive se ne accorge, e le schede scritte contro quegli uffici aumentano.`,
    it`Quando sono la maggioranza gli uffici che guardano a sinistra subiscono i danni maggiori, e le isole passano all’altro metodo.`,
    it`Adesso prevale l’altro ufficio, e le schede scritte contro il primo hanno perso il loro vantaggio. Chi scrive si adegua con ritardo.`,
    it`Dopo ${Math.round(DAYS)} giorni si ritorna al punto di partenza. La quota di schede che passano ha oscillato fino al ${percent(MOST)}, e in media è stata la metà.`,
  ];
  const show = (k, t) => {
    const now = Math.round(((k + t) / 4) * (ROUND.length - 1));
    const { h, p } = ROUND[now];
    done.draw(ROUND.slice(0, now + 1).map(one => at([one.h, one.p])));
    state.shift(at([h, p]));
    centre.fade(k === 3 ? Math.max(0.3, t) : 0.3);
    told.write(it`schede che passano: ${percent(passing(h, p))}`);
  };
  return { scene, steps, show };
}
