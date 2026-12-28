// Sharks and rays in the catch sold at the market of Fiume, before, during and after a war that had stopped the boats.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { FIUME } from './model.mjs';

const WAR = year => year >= 1915 && year <= 1918;
const mean = list => list.reduce((sum, [, share]) => sum + share, 0) / list.length;
export const MEANS = [mean(FIUME.filter(([year]) => WAR(year))), mean(FIUME.filter(([year]) => year > 1919))];

export function figure() {
  const scene = new Sheet(
    it`Quota di squali e razze nel pesce venduto a Fiume dal 1914 al 1923, in percentuale: 11,9 nel primo anno, 36,4 nel 1918, 10,7 nell’ultimo`,
  );
  const at = plot(
    scene,
    { x: [1913.5, 1923.5, it`anno`], y: [0, 40, it`squali e razze, per cento del pescato`] },
    {
      x: FIUME.map(([year]) => [year, String(year)]),
      y: [0, 10, 20, 30, 40].map(v => [v, whole(v)]),
    },
  );
  const bars = FIUME.map(([year, share]) => {
    const [left, top] = at([year - 0.32, share]);
    const [right, bottom] = at([year + 0.32, 0]);
    const bar = scene.tile(
      [
        [left, top],
        [right, top],
        [right, bottom],
        [left, bottom],
      ],
      WAR(year) ? 'red' : 'teal',
    );
    const text = scene.text([(left + right) / 2, top - 7], number(share, 1), 'small');
    return [year, bar, text];
  });
  scene.key(
    [0, 330],
    [
      ['teal', it`anni di pesca ordinaria`],
      ['red', it`gli anni di guerra dell’Italia`],
    ],
  );
  const steps = [
    it`Nel 1914 gli squali e le razze, che si nutrono di altri pesci, erano il 12% del pescato. Durante la guerra l’Adriatico fu minato e pattugliato, e le barche uscirono poco.`,
    it`Negli anni di guerra la loro quota fu in media del ${whole(MEANS[0])}%, con un massimo nel 1918.`,
    it`Ripresa la pesca, la quota diminuì, e dal 1920 al 1923 fu in media del ${whole(MEANS[1])}%.`,
  ];
  const LAST = [1914, 1918, 1923];
  const show = (k, t) => {
    const from = k ? LAST[k - 1] : 1913;
    const year = from + (LAST[k] - from) * t;
    for (const [when, ...parts] of bars) for (const part of parts) part.fade(when <= year + 1e-6 ? 1 : 0);
  };
  return { scene, steps, show };
}
