// Three races of two species, which differ only in how much each one weighs on the other.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { race } from '../../system/race.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [N, K, END] = [24, 8, 500];
const mean = list => list.reduce((sum, v) => sum + v, 0) / list.length;
/** The races, with the mean fitness of the two species at every generation. */
export const RACES = [
  { C: 1, seed: 2, colour: 'blue' },
  { C: 8, seed: 2, colour: 'amber' },
  { C: 20, seed: 2, colour: 'red' },
].map(one => {
  const { fitness, moves, stopped } = race({ N, links: [K, K], C: one.C }, END, generator(one.seed));
  const heights = fitness.map(mean);
  return { ...one, heights, stopped, moves: moves.length, late: mean(heights.slice(-Math.floor(END / 3))) };
});

export function figure() {
  const scene = new Sheet(
    it`L’adattamento medio di due specie nel corso di cinquecento generazioni: con C uguale a uno sale e si ferma, con otto oscilla a una quota minore, con venti resta poco sopra la metà`,
  );
  const at = plot(
    scene,
    { x: [0, END, it`generazioni`], y: [0.4, 0.8, it`adattamento medio delle due specie`] },
    {
      x: [0, 100, 200, 300, 400, 500].map(v => [v, whole(v)]),
      y: [0.4, 0.5, 0.6, 0.7, 0.8].map(v => [v, number(v, 1)]),
    },
  );
  const lines = RACES.map(({ colour }) => scene.wire([at([0, 0.5])], `curve ${colour}`));
  scene.key(
    [0, 330],
    RACES.map(({ C, colour }) => [colour, it`C = ${C}`]),
  );
  const [weak, middle, strong] = RACES;
  const steps = [
    it`Ogni carattere dipende da ${K} altri della stessa specie e da uno dell’altra. L’adattamento cresce, e alla generazione ${weak.stopped} le due specie si trovano entrambe su una cima. Nessun carattere cambierà più.`,
    it`Con otto caratteri altrui su ciascun carattere la corsa non si ferma. In cinquecento generazioni vi sono stati ${middle.moves} cambiamenti, ognuno vantaggioso per chi lo ha compiuto, e l’adattamento medio è ${number(middle.late, 2)}.`,
    it`Con venti la media scende a ${number(strong.late, 2)}. I cambiamenti sono stati ${strong.moves}, e quasi nulla di ciò che una specie guadagna le resta.`,
  ];
  const show = (k, t) =>
    lines.forEach((line, i) => {
      const share = i < k ? 1 : i === k ? t : 0;
      const to = Math.max(1, Math.round(share * END));
      line.fade(share ? (i === k ? 1 : 0.45) : 0);
      line.draw(RACES[i].heights.slice(0, to + 1).map((v, day) => at([day, v])));
    });
  return { scene, steps, show };
}
