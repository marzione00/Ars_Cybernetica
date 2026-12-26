// Three regulators of different origin: alike on ordinary days, unlike when the disturbance leaves the range they know.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const BY = 0.01;
const [TIME, TOP, BOTTOM] = [24, 6, -6];
/** The deviations of the three under a steady push: a machine with a stop, an organism that tires, a chemical balance. */
export function deviations(push, time = TIME) {
  let [machine, body, vigour, rock] = [0, 0, 1, 0];
  const list = [[0, 0, 0, 0]];
  for (let i = 1; i <= time / BY; i++) {
    machine += BY * (push - Math.min(1.5, Math.max(-1.5, machine)));
    const tired = 0.05 * (1 - vigour) - 0.004 * body ** 4 * vigour;
    body = Math.min(99, body + BY * (push - vigour * body));
    vigour = Math.max(0, vigour + BY * tired);
    rock += BY * (push - (Math.exp(rock) - 1));
    if (i % 10 === 0) list.push([i * BY, machine, body, rock]);
  }
  return list;
}
export const PUSHES = [0.3, 2, -1.2];
/** The part of a line that stays within the drawing. */
function within(points) {
  const out = points.findIndex(([, y]) => y > TOP || y < BOTTOM);
  return out < 0 ? points : points.slice(0, out);
}

export function figure() {
  const scene = new Sheet(
    it`Lo scarto di tre regolatori nel tempo: con un disturbo piccolo le tre linee coincidono, con uno grande due di esse sfuggono verso l’alto, con uno contrario sfugge verso il basso la terza`,
  );
  const at = plot(
    scene,
    { x: [0, TIME, it`tempo`], y: [BOTTOM, TOP, it`scarto`] },
    { x: [0, 6, 12, 18, 24].map(v => [v, whole(v)]), y: [-6, -3, 0, 3, 6].map(v => [v, whole(v)]) },
  );
  const sets = PUSHES.map(push => {
    const course = deviations(push);
    return ['blue', 'teal', 'amber'].map((colour, i) =>
      scene.wire(within(course.map(row => [row[0], row[i + 1]])).map(at), `curve ${colour}`),
    );
  });
  scene.key(
    [0, 322],
    [
      ['blue', it`macchina`],
      ['teal', it`organismo`],
      ['amber', it`rocce`],
    ],
  );
  const steps = [
    it`Un disturbo ordinario. Una valvola calcolata, un corpo che reagisce e una reazione chimica lo contengono nella stessa misura, e nessuno potrebbe dire quale linea appartenga a quale.`,
    it`Un disturbo sette volte maggiore. La valvola è tutta aperta e non può fare altro. Il corpo resiste per qualche tempo, poi si esaurisce. Le rocce reagiscono di più quanto più fa caldo, e trattengono lo scarto.`,
    it`Un disturbo contrario. La valvola e il corpo tengono. Le rocce non possono consumare meno di nulla, e lo scarto cresce senza limite.`,
  ];
  const show = (k, t) =>
    sets.forEach((lines, i) => lines.forEach(line => line.fade(i === k ? 1 : 0).reveal(i === k ? t : 1)));
  return { scene, steps, show };
}
