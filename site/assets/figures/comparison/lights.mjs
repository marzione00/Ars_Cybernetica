// The regulators of the chapters against the three conditions: done by themselves, done by someone else, or missing.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [LEFT, WIDE, HIGH, STEP] = [214, 112, 24, 30];
/** For each regulator: variety, encounter, multiplication. «own» is by itself, «hand» by the hand of someone, «none». */
export const GROUPS = [
  [
    [it`regolatore a sfere`, 'hand', 'hand', 'hand'],
    [it`vasche e contatti`, 'own', 'own', 'none'],
  ],
  [
    [it`elenco delle firme`, 'hand', 'own', 'hand'],
    [it`rilevatori a caso`, 'own', 'own', 'none'],
    [it`ufficio con memoria`, 'own', 'hand', 'none'],
    [it`virus informatico`, 'hand', 'own', 'own'],
  ],
  [
    [it`linfociti`, 'own', 'own', 'own'],
    [it`specie viventi`, 'own', 'own', 'own'],
  ],
  [
    [it`rocce e vulcani`, 'none', 'none', 'none'],
    [it`biosfera`, 'own', 'own', 'none'],
  ],
];
const COLOURS = { own: 'teal', hand: 'amber', none: '' };

export function figure() {
  const scene = new Sheet(
    it`Una griglia con dieci regolatori e le tre condizioni della selezione: soltanto i linfociti e le specie le possiedono tutte da sé; alle difese informatiche e ai virus ne fornisce qualcuna una persona; alla biosfera manca la moltiplicazione`,
  );
  [it`varietà`, it`incontro`, it`moltiplicazione`].forEach((name, i) =>
    scene.text([LEFT + i * (WIDE + 6) + WIDE / 2, -14], name),
  );
  let y = 0;
  const groups = GROUPS.map(rows => {
    const parts = rows.flatMap(([name, ...states]) => {
      const row = [scene.text([LEFT - 14, y + 17], name, 'end')];
      states.forEach((state, i) =>
        row.push(
          scene.cell(
            [LEFT + i * (WIDE + 6), y],
            [WIDE, HIGH],
            state === 'none' ? it`manca` : '',
            COLOURS[state],
          ),
        ),
      );
      y += STEP;
      return row;
    });
    y += 8;
    return parts;
  });
  scene.key(
    [0, y + 20],
    [
      ['teal', it`da sé`],
      ['amber', it`per mano di qualcuno`],
    ],
  );
  const steps = [
    it`La macchina e le vasche. Il costruttore ha immaginato le varianti, le ha provate e ha riprodotto la migliore. La cassetta dei contatti varia e prova da sola, e non lascia copie.`,
    it`Le difese informatiche, e ciò da cui difendono. In ciascuna almeno una condizione manca o dipende da una persona. Al virus manca la varietà, che gli fornisce il suo autore.`,
    it`I linfociti e le specie soddisfano le tre condizioni senza alcun aiuto. Sono i soli della tavola.`,
    it`Le rocce non ne soddisfano alcuna, e regolano ugualmente. La biosfera ne soddisfa due, e la terza le manca, perché non ha discendenti.`,
  ];
  const show = (k, t) =>
    groups.forEach((parts, i) => parts.forEach(part => part.fade(i < k ? 1 : i === k ? t : 0)));
  return { scene, steps, show };
}
