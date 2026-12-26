// The table of Ashby: the disturbance chooses a row, the governor a column, and the letter is what comes of it.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

/** In every column the letters are all different: the same answer to different weathers gives different outcomes. */
export const TABLE = ['abc', 'bca', 'cab', 'def', 'efd', 'fde'];
const NAMES = [it`sole forte`, it`sole e vento`, it`nuvole`, it`pioggia`, it`pioggia e vento`, it`nebbia`];
const [WIDE, TALL] = [92, 36];

export function figure() {
  const scene = new Sheet(
    it`Una tabella con sei condizioni del tempo in riga, tre posizioni delle persiane in colonna e l’esito in ogni casella; scegliendo la colonna giusta per ogni riga gli esiti si riducono a due`,
  );
  scene.text([WIDE * 1.5, -34], it`posizione delle persiane`, 'quiet');
  [1, 2, 3].forEach((k, i) => scene.text([i * WIDE + WIDE / 2 - 2, -10], String(k), ''));
  const cells = TABLE.map((row, y) => {
    scene.text([-14, y * TALL + 23], NAMES[y], 'end quiet');
    return [...row].map((letter, x) => scene.cell([x * WIDE, y * TALL], [WIDE - 4, TALL - 4], letter));
  });
  const told = [0, 26, 52].map(dy => scene.text([3 * WIDE + 26, 60 + dy], '', 'start'));
  scene.room([3 * WIDE + 290, 60]);
  const best = TABLE.map((row, y) => row.indexOf(y < 3 ? 'a' : 'd'));
  const choices = [null, TABLE.map(() => 0), best];
  const words = [
    ['', '', ''],
    [it`risposte usate: ${1}`, it`esiti: ${'a b c d e f'}`, it`varietà: ${6}`],
    [it`risposte usate: ${3}`, it`esiti: ${'a d'}`, it`varietà: ${2}`],
  ];
  const steps = [
    it`Il tempo sceglie una riga, chi governa le persiane sceglie una colonna. La lettera è la temperatura che ne risulta. In ogni colonna le lettere sono tutte diverse.`,
    it`Se le persiane rimangono sempre nella prima posizione, a sei condizioni del tempo corrispondono sei temperature. La varietà del disturbo passa intatta.`,
    it`Scegliendo la colonna secondo la riga gli esiti si riducono a due. Con sei condizioni e tre risposte non si può scendere al di sotto.`,
  ];
  const show = (k, t) => {
    cells.forEach((row, y) =>
      row.forEach((cell, x) => {
        const chosen = choices[k]?.[y] === x;
        cell.colour(chosen ? 'amber' : '').fade(k && !chosen ? 0.45 : 1);
      }),
    );
    told.forEach((one, i) => one.write(words[k][i]).fade(k ? t : 0));
  };
  return { scene, steps, show };
}
