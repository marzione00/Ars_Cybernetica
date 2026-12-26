// What the planet absorbs and what it sends out, at every temperature: three meetings.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { absorbed, balances, emitted } from './model.mjs';

export function figure() {
  const scene = new Sheet(
    it`Il calore assorbito e quello emesso dalla Terra secondo la temperatura: il primo è basso quando è coperta di ghiaccio e sale rapidamente fra meno venti e zero gradi, il secondo cresce con regolarità; si incontrano a meno quaranta, a meno otto e a quindici gradi`,
  );
  const at = plot(
    scene,
    { x: [-60, 40, it`temperatura, in gradi`], y: [50, 300, it`calore per metro quadrato, in watt`] },
    {
      x: [-60, -40, -20, 0, 20, 40].map(v => [v, whole(v)]),
      y: [50, 100, 150, 200, 250, 300].map(v => [v, whole(v)]),
    },
  );
  const gain = scene.wire(along(-60, 40, d => absorbed(d), 160).map(at), 'curve amber');
  const loss = scene.wire(along(-60, 40, d => emitted(d)).map(at), 'curve red');
  const all = balances();
  const marks = all.map(({ degrees, stable }) =>
    scene.ring(at([degrees, emitted(degrees)]), 9, stable ? 'blue lit' : ''),
  );
  scene.key(
    [0, 330],
    [
      ['amber', it`calore assorbito`],
      ['red', it`calore emesso`],
    ],
  );
  const [cold, middle, warm] = all.map(({ degrees }) => whole(Math.round(degrees)));
  const steps = [
    it`Un corpo emette tanto più calore quanto più è caldo. La Terra ne assorbe una quantità che dipende dal ghiaccio. Coperta di bianco trattiene meno di un terzo della luce, libera più di due terzi.`,
    it`Le due curve si incontrano tre volte. A ${warm} gradi si trova il clima di oggi, a ${cold} una Terra ghiacciata da polo a polo.`,
    it`Il terzo incontro, a ${middle} gradi, è instabile. Un poco più calda, la Terra perde ghiaccio e assorbe di più. Un poco più fredda, ne acquista.`,
  ];
  const show = (k, t) => {
    gain.reveal(k ? 1 : t);
    loss.reveal(k ? 1 : t);
    marks.forEach((mark, i) => mark.fade(i === 1 ? (k === 2 ? t : 0) : k ? (k === 1 ? t : 1) : 0));
  };
  return { scene, steps, show };
}
