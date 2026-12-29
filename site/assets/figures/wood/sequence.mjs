// The lava of Themis in the model of the chapter: lichens, ferns and trees as shares of its surface, and the soil that
// they leave to one another. The three flows of the slope are three moments of the same course.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { lava } from './model.mjs';

const END = 240; // years
const COURSE = lava(END);
export const AGES = [30, 90, 200];
const when = age => COURSE.find(([year]) => Math.abs(year - age) < 1e-6);
const percent = share => whole(100 * share);

export function figure() {
  const scene = new Sheet(
    it`Quanta parte della lava è coperta da licheni, felci e alberi con il passare degli anni: i licheni prevalgono nei primi ottanta, le felci fino a centocinquanta, poi gli alberi; tre segni indicano le colate di trenta, novanta e duecento anni`,
  );
  const at = plot(
    scene,
    { x: [0, END, it`età della colata, in anni`], y: [0, 100, it`parte della superficie, %`] },
    {
      x: [0, 40, 80, 120, 160, 200, 240].map(v => [v, whole(v)]),
      y: [0, 25, 50, 75, 100].map(v => [v, whole(v)]),
    },
  );
  const HUES = ['amber', 'teal', 'green'];
  const lines = HUES.map((hue, i) =>
    scene.wire(
      COURSE.map(row => at([row[0], 100 * row[i + 1]])),
      `curve ${hue}`,
    ),
  );
  const marks = AGES.map((age, i) => {
    const line = scene.wire([at([age, 0]), at([age, 100])], `curve ${HUES[i]} dashed`);
    return [line, scene.ring(at([age, 100 * when(age)[i + 1]]), 7, HUES[i])];
  });
  scene.key(
    [0, 330],
    [
      ['amber', it`licheni`],
      ['teal', it`felci`],
      ['green', it`alberi`],
    ],
  );
  const soil = age => number(when(age)[4], age < 60 ? 1 : 0);
  const steps = [
    it`Dopo trent’anni i licheni coprono ${percent(when(30)[1])} centesimi della lava. Il terreno che hanno formato è spesso ${soil(30)} centimetri, e nessuna pianta con radici vi si mantiene.`,
    it`Dopo novanta le felci ne coprono ${percent(when(90)[2])} centesimi. Hanno trovato ${soil(90)} centimetri di terreno, e tolgono la luce ai licheni.`,
    it`Dopo duecento gli alberi coprono ${percent(when(200)[3])} centesimi della colata, su ${soil(200)} centimetri di terreno. Le felci restano dove un albero è caduto.`,
  ];
  const show = (k, t) => {
    const from = k ? AGES[k - 1] : 0;
    const to = k === 2 ? END : AGES[k];
    const seen = Math.max(1, from + (to - from) * t);
    lines.forEach((line, i) =>
      line
        .draw(COURSE.filter(([year]) => year <= seen + 1e-6).map(row => at([row[0], 100 * row[i + 1]])))
        .reveal(1),
    );
    marks.forEach((parts, i) => parts.forEach(part => part.fade(AGES[i] <= seen + 1e-6 ? 1 : 0)));
  };
  return { scene, steps, show };
}
