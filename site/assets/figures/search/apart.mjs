// Eight tanks to be made stable: all together, or in groups that ignore one another.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { GROUPS } from './measured.mjs';
import { attempts, together } from './stability.mjs';

export const PLANS = [8, 4, 2].map(size => ({
  size,
  row: (8 / size) * attempts(GROUPS[size]),
  side: together(GROUPS[size], 8 / size),
}));
const [WIDTH, STEP, SMALL] = [330, 92, 30];
const long = value => (Math.log10(value) / 2) * WIDTH;

export function figure() {
  const scene = new Sheet(
    it`Otto vasche in un solo gruppo richiedono in media settantasette tentativi; in due gruppi di quattro o in quattro di due ne bastano cinque se si procede un gruppo alla volta, meno se si procede insieme`,
  );
  const names = [it`tutte insieme`, it`due gruppi di quattro`, it`quattro gruppi di due`];
  const rows = PLANS.map(({ size, row, side }, i) => {
    const y = i * STEP;
    const boxes = Array.from({ length: 8 }, (_, k) =>
      scene.cell([k * (SMALL - 6) + Math.floor(k / size) * 9, y], [SMALL - 9, 30], '', i ? 'blue' : 'red'),
    );
    return [
      ...boxes,
      scene.text([0, y + 52], names[i], 'start quiet'),
      scene.cell([250, y], [long(row), 18], '', i ? 'blue' : 'red'),
      scene.text([258 + long(row), y + 15], number(row, row > 20 ? 0 : 1), 'start'),
      ...(i
        ? [
            scene.cell([250, y + 26], [long(side), 18], '', 'amber'),
            scene.text([258 + long(side), y + 41], number(side, 1), 'start'),
          ]
        : []),
    ];
  });
  scene.key(
    [250, 3 * STEP],
    [
      ['blue', it`un gruppo dopo l’altro`],
      ['amber', it`tutti nello stesso tempo`],
    ],
  );
  scene.text([250, -14], it`tentativi in media, su scala logaritmica`, 'start quiet');
  const steps = [
    it`Se ogni vasca è collegata a tutte le altre il tentativo riesce soltanto quando l’intero gruppo è stabile, e ne occorrono in media ${whole(Math.round(PLANS[0].row))}.`,
    it`Separando le vasche in due gruppi ognuno conserva la propria soluzione mentre l’altro cerca. Ne bastano ${number(PLANS[1].row, 1)}, oppure ${number(PLANS[1].side, 1)} se cercano nello stesso tempo.`,
    it`Con quattro coppie ne occorrono ${number(PLANS[2].row, 1)} una dopo l’altra, e ${number(PLANS[2].side, 1)} insieme.`,
  ];
  const show = (k, t) =>
    rows.forEach((list, i) => list.forEach(part => part.fade(i < k ? 1 : i === k ? (k ? t : 1) : 0)));
  return { scene, steps, show };
}
