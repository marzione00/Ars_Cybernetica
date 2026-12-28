// The experiment of Kluane: the density of the hares on land without lynxes, on land with more food, and with both.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HARES } from './model.mjs';

export function figure() {
  const scene = new Sheet(
    it`Densità delle lepri a Kluane rispetto ai terreni di confronto: due volte senza predatori di terra, tre volte con cibo aggiunto, undici volte con entrambi`,
  );
  const at = plot(
    scene,
    { x: [0, 4, ''], y: [0, 12, it`densità delle lepri, rispetto al confronto`] },
    { x: [], y: [0, 2, 4, 6, 8, 10, 12].map(v => [v, whole(v)]) },
  );
  const names = [it`confronto`, it`senza linci`, it`più cibo`, it`entrambi`];
  const bars = HARES.map((times, i) => {
    const [left, top] = at([i + 0.2, times]);
    const [right, bottom] = at([i + 0.8, 0]);
    scene.text([(left + right) / 2, bottom + 21], names[i], 'quiet');
    const bar = scene.tile(
      [
        [left, top],
        [right, top],
        [right, bottom],
        [left, bottom],
      ],
      ['teal', 'blue', 'green', 'amber'][i],
    );
    return [bar, scene.text([(left + right) / 2, top - 8], `× ${whole(times)}`)];
  });
  const product = scene.wire([at([3.1, 6]), at([3.9, 6])], 'curve red dashed');
  const steps = [
    it`Un recinto elettrico teneva lontani linci e coyote da un chilometro quadrato di foresta. Fra il massimo e la discesa del ciclo le lepri vi erano il doppio che altrove.`,
    it`Dove veniva aggiunto cibo erano il triplo.`,
    it`Con il recinto e con il cibo erano undici volte tante. Se i due effetti fossero indipendenti sarebbero state sei volte, come indica la linea tratteggiata.`,
  ];
  const show = k => {
    bars.forEach(parts => parts.forEach(part => part.fade(0)));
    bars.slice(0, k + 2).forEach(parts => parts.forEach(part => part.fade(1)));
    product.fade(k === 2 ? 1 : 0);
  };
  return { scene, steps, show };
}
