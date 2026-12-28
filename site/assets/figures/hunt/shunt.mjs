// What becomes of what the algae of the sea produce: eaten, it climbs towards the fish; burst by a virus, it goes back
// into the water and feeds the bacteria (the viral shunt of Wilhelm and Suttle, 1999).
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [W, H] = [164, 44];
const PLACES = {
  algae: [0, 210],
  grazers: [215, 105],
  fish: [430, 0],
  water: [215, 315],
  bacteria: [430, 210],
};
const middle = name => [PLACES[name][0] + W / 2, PLACES[name][1] + H / 2];
/** From the edge of a box to the edge of another. */
function between(from, to) {
  const [[x0, y0], [x1, y1]] = [middle(from), middle(to)];
  const [dx, dy] = [x1 - x0, y1 - y0];
  const cut = Math.min((W / 2 + 12) / Math.abs(dx || 1e-9), (H / 2 + 12) / Math.abs(dy || 1e-9));
  return [
    [x0 + dx * cut, y0 + dy * cut],
    [x1 - dx * cut, y1 - dy * cut],
  ];
}
const LINKS = [
  ['algae', 'grazers', 'teal'],
  ['grazers', 'fish', 'teal'],
  ['bacteria', 'grazers', 'teal'],
  ['algae', 'water', 'red'],
  ['bacteria', 'water', 'red'],
  ['water', 'bacteria', 'amber'],
];

export function figure() {
  const scene = new Sheet(
    it`Due vie per la materia prodotta dalle alghe del mare: quella che porta agli animali e ai pesci, e quella dei virus, che rompono le cellule e restituiscono la materia all’acqua e ai batteri`,
  );
  const names = {
    algae: it`alghe`,
    grazers: it`animali minuti`,
    fish: it`pesci`,
    water: it`materia disciolta`,
    bacteria: it`batteri`,
  };
  const boxes = Object.fromEntries(
    Object.entries(PLACES).map(([name, place]) => [
      name,
      scene.cell(
        place,
        [W, H],
        names[name],
        { algae: 'green', water: 'blue', bacteria: 'amber' }[name] ?? 'teal',
      ),
    ]),
  );
  const arrows = LINKS.map(([from, to, colour]) => {
    const ends = between(from, to);
    // Two arrows between the same two places stand side by side.
    const [[x0, y0], [x1, y1]] = ends;
    const aside = [from, to].every(name => ['water', 'bacteria'].includes(name)) ? 9 : 0;
    const by = aside / Math.hypot(x1 - x0, y1 - y0);
    return scene.arrow(...ends.map(([x, y]) => [x - (y1 - y0) * by, y + (x1 - x0) * by]), `arrow ${colour}`);
  });
  const viruses = scene.text([290, 296], it`virus`, 'strong');
  const steps = [
    it`Gli animali minuti si nutrono di alghe e di batteri, e i pesci si nutrono di loro. A ogni passaggio gran parte della materia viene respirata.`,
    it`Un virus rompe la cellula in cui si è moltiplicato. Ciò che essa conteneva si scioglie nell’acqua, e i pesci non ne ricevono nulla.`,
    it`I batteri assorbono la materia disciolta, e molti sono a loro volta infettati. L’azoto, il fosforo e il ferro ritornano disponibili vicino alla superficie, dove le alghe possono usarli di nuovo.`,
  ];
  const show = (k, t) => {
    const seen = [3, 5, 6][k];
    const before = [0, 3, 5][k];
    arrows.forEach((arrow, i) => arrow.fade(i < before ? 1 : i < seen ? t : 0));
    viruses.fade(k ? 1 : 0);
    boxes.water.fade(k ? 1 : 0);
  };
  return { scene, steps, show };
}
