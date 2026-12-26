// The self of a process, by Forrest, Hofmeyr, Somayaji and Longstaff (1996): the pairs of system calls that follow one
// another within a window. The two traces are those of the article.
import { it } from '../../common/i18n.mjs';
import { percent } from '../../common/numbers.mjs';
import { Sheet } from '../engine/sheet.mjs';

const K = 3; // how many calls ahead are recorded
export const USUAL = ['open', 'read', 'mmap', 'mmap', 'open', 'getrlimit', 'mmap', 'close'];
export const ALTERED = ['open', 'read', 'mmap', 'open', 'open', 'getrlimit', 'mmap', 'close'];
const pairs = trace =>
  trace.flatMap((call, i) =>
    trace.slice(i + 1, i + 1 + K).map((later, d) => ({ i, d: d + 1, key: `${call} ${d + 1} ${later}` })),
  );
/** The pairs of a trace that the usual one has never shown. */
export function strange(trace) {
  const known = new Set(pairs(USUAL).map(({ key }) => key));
  const all = pairs(trace);
  return { all, unknown: all.filter(({ key }) => !known.has(key)) };
}
export function figure() {
  const [w, x] = [86, 0];
  const scene = new Sheet(
    it`Due successioni di chiamate di sistema: nella seconda una chiamata è cambiata, e quattro coppie di chiamate risultano ignote`,
  );
  const centre = i => x + i * w + (w - 5) / 2;
  const usual = scene.row([x, 70], USUAL, { w: w - 5, gap: 5 });
  const altered = scene.row([x, 230], ALTERED, { w: w - 5, gap: 5 });
  scene.text([x, 8], it`uso normale`, 'start blue');
  scene.text([x, 166], it`traccia da esaminare`, 'start amber');
  const arc = (i, d, y) => {
    const [a, b] = [centre(i), centre(i + d)];
    return Array.from({ length: 17 }, (_, n) => [
      a + ((b - a) * n) / 16,
      y - 4 - 17 * d * Math.sin((Math.PI * n) / 16),
    ]);
  };
  const first = pairs(USUAL).map(({ i, d }) => ({ i, part: scene.wire(arc(i, d, 70), 'curve blue') }));
  const { all, unknown } = strange(ALTERED);
  const second = all.map(({ i, d, key }) => {
    const wrong = unknown.some(one => one.key === key && one.i === i);
    return { i, wrong, part: scene.wire(arc(i, d, 230), 'curve ' + (wrong ? 'red' : 'blue')) };
  });
  const steps = [
    it`Un programma in esecuzione chiede servizi al sistema operativo con una successione di chiamate. Questa è presa dall’articolo del 1996.`,
    it`Per ogni chiamata si annota quali possono seguirla a distanza di uno, due e tre passi. Alla prima, open, seguono read, mmap e mmap.`,
    it`Percorsa l’intera successione, l’insieme delle coppie annotate costituisce il proprio di quel programma: ${all.length} coppie, alcune delle quali ripetute.`,
    it`Nella traccia da esaminare la quarta chiamata è open, dove l’uso normale prevede mmap.`,
    it`Le coppie mai osservate sono ${unknown.length} su ${all.length}, il ${percent(unknown.length / all.length, 0)}. È bastato cambiare una sola chiamata.`,
  ];
  const show = (k, t) => {
    for (const { i, part } of first)
      part.fade(k === 0 ? 0 : k === 1 ? (i === 0 ? t : 0) : k === 2 ? (i === 0 ? 1 : t) : 0.35);
    usual.forEach((cell, i) => cell.colour(k === 1 && i === 0 ? 'blue' : k === 1 && i <= K ? 'teal' : ''));
    altered.forEach((cell, i) => cell.colour(k >= 3 && i === 3 ? 'red' : ''));
    for (const { wrong, part } of second) part.fade(k < 4 ? 0 : wrong ? t : t * 0.35);
  };
  return { scene, steps, show };
}
