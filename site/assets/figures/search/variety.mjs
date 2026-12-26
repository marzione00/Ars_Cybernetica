// The least number of outcomes that a governor can leave, against the number of its answers.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const WEATHERS = 24;
export const least = answers => Math.ceil(WEATHERS / answers);

export function figure() {
  const scene = new Sheet(
    it`Il numero minimo di esiti con ventiquattro condizioni del tempo: ventiquattro con una sola risposta, dodici con due, otto con tre, e uno soltanto quando le risposte sono ventiquattro`,
  );
  const at = plot(
    scene,
    { x: [0, WEATHERS + 1, it`risposte disponibili`], y: [0, WEATHERS, it`esiti, come minimo`] },
    { x: [1, 6, 12, 18, 24].map(v => [v, whole(v)]), y: [0, 6, 12, 18, 24].map(v => [v, whole(v)]) },
  );
  const bars = Array.from({ length: WEATHERS }, (_, i) => {
    const [x, y] = at([i + 1, least(i + 1)]);
    const [, foot] = at([0, 0]);
    return scene.cell([x - 8, y], [16, foot - y], '', 'blue');
  });
  const PLACES = [1, 4, 12, 24];
  const steps = [
    it`Il tempo può presentarsi in ${WEATHERS} modi. Con una sola posizione delle persiane la serra ha ${least(1)} temperature diverse.`,
    it`Con quattro posizioni si può scendere a ${least(4)}, se per ogni condizione viene scelta quella adatta.`,
    it`Con dodici restano ${least(12)} temperature.`,
    it`Per averne una sola occorrono tante posizioni quante sono le condizioni del tempo.`,
  ];
  const show = k => bars.forEach((bar, i) => bar.colour(i + 1 === PLACES[k] ? 'amber' : 'blue'));
  return { scene, steps, show };
}
