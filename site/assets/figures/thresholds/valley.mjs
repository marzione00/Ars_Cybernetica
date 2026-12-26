// The two climates as two valleys with a ridge between them, and one of them that fills up while the light fades.
import { it } from '../../common/i18n.mjs';
import { percent, whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { mix } from '../engine/space.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { balances, rate } from './model.mjs';

const [FROM, TO, PARTS] = [-60, 35, 190];
const TODAY = 14.6;
/** The height of the ground at every temperature: minus the sum of the speeds, from the left. */
export function ground(light) {
  const speed = rate({ light });
  const by = (TO - FROM) / PARTS;
  const list = [[FROM, 0]];
  for (let i = 1; i <= PARTS; i++) {
    const degrees = FROM + i * by;
    list.push([degrees, list.at(-1)[1] - speed([degrees - by / 2])[0] * by]);
  }
  // The profiles are drawn at the same height where the climate of today lies.
  const base = list.find(([degrees]) => degrees >= TODAY)[1];
  return list.map(([d, v]) => [d, v - base]);
}
const LIGHTS = [1, 0.94, 0.885];
const [LOWEST, HIGHEST] = [-130, 60];

export function figure() {
  const scene = new Sheet(
    it`Un profilo con due valli, quella fredda a sinistra e quella temperata a destra, e una sfera nella seconda; al diminuire della luce la valle temperata si spiana e scompare, e la sfera rotola in quella fredda`,
  );
  const at = plot(
    scene,
    { x: [FROM, TO, it`temperatura, in gradi`], y: [LOWEST, HIGHEST, ''] },
    { x: [-60, -40, -20, 0, 20].map(v => [v, whole(v)]), y: [] },
  );
  const shape = light => ground(light).filter(([, v]) => v <= HIGHEST && v >= LOWEST);
  const lines = LIGHTS.map((light, i) =>
    scene.wire(shape(light).map(at), `curve ${['blue', 'amber', 'red'][i]}`),
  );
  const ball = scene.ring([0, 0], 10, 'amber lit');
  const heights = LIGHTS.map(ground);
  const heightAt = (k, degrees) => {
    const place = ((degrees - FROM) / (TO - FROM)) * PARTS;
    const i = Math.min(PARTS - 1, Math.floor(place));
    return mix(heights[k][i][1], heights[k][i + 1][1], place - i);
  };
  const rests = LIGHTS.map(light => balances({ light }).at(-1).degrees);
  const steps = [
    it`La temperatura si comporta come una sfera su un terreno. Le valli sono i climi stabili, e la cresta che le separa si trova a otto gradi sotto zero.`,
    it`Con il ${percent(1 - LIGHTS[1], 0)} di luce in meno la valle temperata è meno profonda. Il clima è un poco più freddo, e un disturbo minore basta a farlo uscire.`,
    it`Con quasi il ${percent(0.12, 0)} in meno la valle è scomparsa. Non occorre alcun disturbo. La sfera rotola fino in fondo, e quando la luce ritorna rimane dov’è.`,
  ];
  const show = (k, t) => {
    lines.forEach((line, i) => line.fade(i === k ? 1 : i < k ? 0.3 : 0));
    const from = rests[Math.max(0, k - 1)];
    const degrees =
      k === 0 ? rests[0] + 9 * Math.cos(9 * t) * (1 - t) : mix(from, rests[k], k === 2 ? t ** 2 : t);
    const [x, y] = at([degrees, heightAt(k, degrees)]);
    ball.shift([x, y - 10]);
  };
  return { scene, steps, show };
}
