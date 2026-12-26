// Two rates against the number of struck machines: that of the card, and that of a crew that can only clean so many
// machines in a day. Between the smallest crew that prevents and the smallest that cures the lines meet twice.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { mix } from '../engine/space.mjs';
import { ALL, cleaned, levels, spread } from './model.mjs';

const CREWS = [20, 5, 20, 35];

export function figure() {
  const scene = new Sheet(
    it`Il ritmo di diffusione della scheda e quello della squadra che ripulisce le macchine: con venti macchine al giorno le due linee si incontrano due volte oltre lo zero`,
  );
  const top = 36;
  const at = plot(
    scene,
    { x: [0, ALL, it`macchine colpite`], y: [0, top, it`macchine al giorno`] },
    {
      x: [0, 100, 200, 300, 400].map(v => [v, whole(v)]),
      y: [0, 10, 20, 30].map(v => [v, whole(v)]),
    },
  );
  scene.wire(along(0, ALL, spread).map(at), 'curve red');
  scene.text(at([215, 26.4]), it`colpite`, 'red');
  const crew = scene.wire([at([0, 0])], 'curve amber');
  const name = scene.text([0, 0], it`ripulite`, 'amber end');
  const marks = [scene.ring([0, 0], 8, ''), scene.ring([0, 0], 8, 'blue lit')];
  const [low, high] = levels(20).map(Math.round);
  const steps = [
    it`La scheda si diffonde più in fretta quando le macchine colpite sono circa la metà. La squadra ne ripulisce di più quando ve ne sono di più, fino a un massimo che non può superare.`,
    it`Una squadra capace di ripulire cinque macchine al giorno resta quasi ovunque al di sotto della scheda, che si diffonde anche partendo da una macchina sola.`,
    it`Con venti macchine al giorno la squadra prevale finché le colpite sono meno di ${whole(low)}, perde terreno fra ${whole(low)} e ${whole(high)}, e trova in ${whole(high)} un equilibrio stabile.`,
    it`Con trentacinque la squadra prevale ovunque, e la scheda scompare qualunque sia il numero di macchine già colpite.`,
  ];
  const show = (k, t) => {
    const p = mix(CREWS[Math.max(0, k - 1)], CREWS[k], t);
    crew.draw(along(0, ALL, x => cleaned(x, p)).map(at));
    const [x, y] = at([ALL, cleaned(ALL, p)]);
    name.shift([x, y - 9]);
    const found = levels(p);
    marks.forEach((mark, i) => {
      const seen = k !== 1 && k !== 3 && found.length && found[i] > 0;
      if (seen) mark.shift(at([found[i], spread(found[i])]));
      mark.fade(seen ? 1 : 0);
    });
  };
  return { scene, steps, show };
}
