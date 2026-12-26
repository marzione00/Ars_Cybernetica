// The card of the third greenhouse, written again until no version is left that a memory would not recognise.
import { it } from '../../common/i18n.mjs';
import { generator } from '../../system/random.mjs';
import { contiguous, written } from '../../system/strings.mjs';
import { versions } from '../../system/versions.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HARMFUL } from './model.mjs';

const [LENGTH, R, CELL, ROW] = [16, 8, 34, 52];
const FREE = parseInt(HARMFUL, 2);
export const CARDS = versions(FREE, LENGTH, R, generator(8));
/** Another version with its harmful part intact, and the memory that recognises it. */
function attempt() {
  const [first] = CARDS;
  for (let card = first + 1; ; card++) {
    if ((card & ~FREE) !== (first & ~FREE) || CARDS.includes(card)) continue;
    return { card, by: CARDS.findIndex(one => contiguous(one, card, LENGTH, R)) };
  }
}
export const FIFTH = attempt();
/** The first place, from the left, where two cards have r equal positions in a row. */
function meeting(a, b) {
  const [x, y] = [a, b].map(card => written(card, LENGTH));
  for (let i = 0; i + R <= LENGTH; i++) if (x.slice(i, i + R) === y.slice(i, i + R)) return i;
  return -1;
}
export function figure() {
  const scene = new Sheet(
    it`Cinque righe di sedici posizioni: le prime quattro versioni della scheda differiscono in ogni finestra di otto posizioni e conservano la parte dannosa, la quinta coincide in una finestra con una precedente`,
  );
  const all = [...CARDS, FIFTH.card];
  const at = i => i * (CELL + 2);
  const rows = all.map((card, k) => {
    const cells = [...written(card, LENGTH)].map((bit, i) =>
      scene.cell([at(i), k * ROW], [CELL, 34], bit, HARMFUL[i] === '0' ? 'red' : ''),
    );
    const name = scene.text([-14, k * ROW + 22], k < 4 ? it`versione ${k + 1}` : it`un’altra`, 'end quiet');
    return [...cells, name];
  });
  const place = meeting(FIFTH.card, all[FIFTH.by]);
  const frame = k =>
    scene.wire(
      [
        [at(place) - 3, k * ROW - 5],
        [at(place + R) + 1, k * ROW - 5],
        [at(place + R) + 1, k * ROW + 39],
        [at(place) - 3, k * ROW + 39],
        [at(place) - 3, k * ROW - 5],
      ],
      'curve amber',
    );
  const frames = [frame(FIFTH.by), frame(4)];
  const steps = [
    it`La scheda della terza serra. Le sei posizioni centrali producono gli orari sbagliati, e se venissero cambiate la scheda sarebbe innocua.`,
    it`L’ufficio la ricorda. La seconda versione deve differire dalla prima in ogni gruppo di otto posizioni contigue, e può cambiare soltanto le dieci esterne.`,
    it`La terza deve differire dalle prime due allo stesso modo.`,
    it`La quarta esaurisce le possibilità. Un gruppo di otto posizioni che contenga tutta la parte dannosa ne ha due libere, nelle quali si possono scrivere soltanto quattro combinazioni.`,
    it`Ogni ulteriore versione ripete una delle quattro. Quella qui riportata coincide con la versione ${FIFTH.by + 1} nelle otto posizioni indicate, e la memoria la riconosce.`,
  ];
  const show = (k, t) => {
    rows.forEach((row, i) => row.forEach(part => part.fade(i < k ? 1 : i === k ? (k ? t : 1) : 0)));
    for (const one of frames) one.fade(k === 4 ? t : 0);
  };
  return { scene, steps, show };
}
