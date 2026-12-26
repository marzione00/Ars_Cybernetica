// The nitrogen of the deep sea, when more or less of it is destroyed: with those who can take it from the air, and
// without them.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../contagion/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

export const NEEDED = 16; // atoms of nitrogen for one of phosphorus, in the plankton
export const COST = 0.2; // the part of their growth that it costs to take nitrogen from the air
const LOSS = 0.2;
const GIVEN = 20;
const PHOSPHORUS = 2;
/** The nitrogen for each phosphorus after a long time, when a given share of it is destroyed in each unit of time. */
export function settle(destroyed) {
  let [fixers, others, nitrogen] = [0.1, 0.3, 30];
  const by = 0.2;
  for (let i = 0; i < 6000; i++) {
    const room = 1 - fixers - others;
    const a = fixers * (room * (1 - COST) - LOSS) + 0.0005 * room;
    const b = others * (room * Math.min(1, nitrogen / (NEEDED * PHOSPHORUS)) - LOSS) + 0.0005 * room;
    nitrogen += by * (GIVEN * fixers - destroyed * nitrogen);
    fixers += by * a;
    others += by * b;
  }
  return { ratio: nitrogen / PHOSPHORUS, fixers };
}

export function figure() {
  const scene = new Sheet(
    it`Gli atomi di azoto per ogni atomo di fosforo nel mare, secondo la quota di azoto distrutta: senza i microbi che lo prendono dall’aria il rapporto crolla, con loro rimane vicino a tredici`,
  );
  const at = plot(
    scene,
    {
      x: [0.02, 0.5, it`azoto distrutto, in proporzione`],
      y: [0, 24, it`atomi di azoto per atomo di fosforo`],
    },
    {
      x: [0.02, 0.1, 0.2, 0.3, 0.4, 0.5].map(v => [v, number(v, v < 0.1 ? 2 : 1)]),
      y: [0, 8, 16, 24].map(v => [v, whole(v)]),
    },
  );
  scene.wire([at([0.02, NEEDED]), at([0.5, NEEDED])], 'track dashed');
  // Without them a constant supply would be shared by the destruction, in inverse proportion.
  const alone = scene.wire(along(0.02, 0.5, destroyed => 0.45 / destroyed, 60).map(at), 'curve red');
  const together = scene.wire(
    along(0.02, 0.5, destroyed => settle(destroyed).ratio, 24).map(at),
    'curve blue',
  );
  scene.key(
    [0, 330],
    [
      ['red', it`con una provvista costante`],
      ['blue', it`con i microbi che lo prendono dall’aria`],
    ],
  );
  const level = NEEDED * (1 - COST);
  const steps = [
    it`Il plancton richiede sedici atomi di azoto per ogni atomo di fosforo. Se la provvista fosse costante, una distruzione dieci volte maggiore ridurrebbe l’azoto a un decimo.`,
    it`Alcuni microbi lo prendono dall’aria, con molta fatica. Quando nel mare scarseggia essi prevalgono, e ciò che lasciano morendo lo ricostituisce. Il rapporto si ferma a circa ${number(level, 1)}, qualunque sia la distruzione.`,
  ];
  const show = (k, t) => {
    alone.reveal(k ? 1 : t).fade(k ? 0.5 : 1);
    together.fade(k ? 1 : 0).reveal(k ? t : 0);
  };
  return { scene, steps, show };
}
