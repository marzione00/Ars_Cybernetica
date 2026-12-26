// The censoring of the detectors: a candidate is compared with the register of self, and only what recognises none of
// its strings reaches the tray. The strings and the outcomes are real ones.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { contiguous, mature, randomStrings, written } from '../../system/strings.mjs';
import { Scene } from '../engine/scene.mjs';
import { during, mixPoint } from '../engine/space.mjs';

const [L, R] = [16, 8];
const [DOOR, DESK, BIN, TRAY] = [
  [40, 105, 34],
  [225, 105, 34],
  [225, 215, 4],
  [420, 105, 12],
];

export function figure() {
  // The same register as the first experiment of the chapter, and the detectors that it lets through.
  const random = generator(1);
  const self = randomStrings(60, L, random);
  const { tries } = mature(400, self, L, R, random, 1e6);
  const draw = generator(12);
  const known = value => self.some(item => contiguous(value, item, L, R));
  const next = wanted => {
    for (;;) {
      const value = draw.bits() & 0xffff;
      if (known(value) === wanted) return value;
    }
  };
  const [bad, good] = [next(true), next(false)];
  const scene = new Scene(
    it`Un candidato passa davanti al registro del proprio: se ne riconosce una stringa cade nello scarto, altrimenti raggiunge il vassoio dei rilevatori`,
  );
  scene.board([480, 250]);
  scene.wire(
    [DOOR, TRAY].map(([x, y]) => [x, y, 0]),
    'track',
  );
  scene.wire(
    [DESK, BIN].map(([x, y]) => [x, y, 0]),
    'track dashed',
  );
  scene.box([10, 78, 0], [54, 54, 30], 'blue');
  for (let i = 0; i < 8; i++) scene.box([150 + i * 19, 18, 0], [8, 48, 44], 'teal');
  scene.box([188, 190, 0], [74, 44, 5], 'red');
  scene.box([385, 70, 0], [74, 70, 8], 'amber');
  const cards = [0, 1, 2].map(i => scene.box([397, 78 + i * 18, 8], [50, 6, 26], 'amber'));
  scene.plate([37, 105, 30], [-40, -58], it`generatore`, 'blue');
  scene.plate([226, 40, 44], [30, -56], it`registro del proprio`, 'teal');
  scene.plate([225, 212, 5], [-70, 44], it`scarto`, 'red');
  scene.plate([422, 105, 10], [30, -62], it`rilevatori`, 'amber');
  const packet = scene.packet('blue');
  scene.room([40, 105, 90]);
  const [a, b] = [bad, good].map(value => written(value, L));
  const steps = [
    it`Il registro contiene sessanta stringhe di sedici bit. I candidati a rilevatore sono generati a caso, senza riguardo per il registro né per ciò che si vuole scoprire.`,
    it`Il candidato ${a} viene confrontato con ciascuna stringa del registro.`,
    it`Con una di esse condivide almeno otto bit contigui. Se entrasse in servizio segnalerebbe il proprio, e viene eliminato.`,
    it`Il candidato ${b} non ha otto bit contigui in comune con alcuna stringa del registro.`,
    it`Esso diventa un rilevatore. Tutto ciò che in seguito riconoscerà sarà, per costruzione, estraneo al registro.`,
    it`Per ottenere quattrocento rilevatori sono occorsi ${whole(tries)} candidati. Gli altri ${whole(tries - 400)} sono andati allo scarto.`,
  ];
  const show = (k, t) => {
    const routes = { 1: [DOOR, DESK], 2: [DESK, BIN], 3: [DOOR, DESK], 4: [DESK, TRAY] };
    packet.colour(k === 2 ? 'red' : k === 4 ? 'amber' : 'blue');
    packet.write(k === 1 || k === 2 ? a : k === 3 || k === 4 ? b : '');
    if (routes[k]) packet.place(mixPoint(...routes[k], t), 1);
    else packet.fade(0);
    cards.forEach((card, i) => card.fade(k === 5 ? during(t, i / 3, (i + 1) / 3) : 0));
  };
  return { scene, steps, show };
}
