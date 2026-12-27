// Many networks instead of one: how many lamps come to rest, and how often an error spreads, for every number of lamps
// watched.
import { button, el } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { number, percent, whole } from '../common/numbers.mjs';
import { plot } from '../figures/engine/plot.mjs';
import { Sheet } from '../figures/engine/sheet.mjs';
import { crowd } from './net.mjs';

const [NETWORKS, MOST] = [60, 8];

/** The part of the page; lit(): the preference for the lighted answer, as it is at that moment. */
export function crowdOf(lit) {
  const scene = new Sheet(
    it`Per ogni numero di lampade osservate, la quota di lampade ferme e la quota di errori che si diffondono; una linea verticale segna la soglia`,
  );
  const at = plot(
    scene,
    {
      x: [0, MOST, it`lampade osservate da ciascuna`],
      y: [0, 1, it`quota`],
      width: 520,
      height: 240,
    },
    {
      x: Array.from({ length: MOST + 1 }, (_, K) => [K, whole(K)]),
      y: [0, 0.5, 1].map(v => [v, percent(v, 0)]),
    },
  );
  const lines = ['blue', 'red'].map(colour => scene.wire([at([0, 0]), at([0.01, 0])], `curve ${colour}`));
  const border = scene.wire([at([0, 0]), at([0, 1])], 'track dashed');
  scene.key(
    [0, 306],
    [
      ['blue', it`lampade ferme`],
      ['red', it`errori che si diffondono`],
    ],
  );
  for (const line of [...lines, border]) line.fade(0);
  const said = el('p', { role: 'status' });
  let asked = 0;
  function begin() {
    const ask = ++asked;
    const p = lit();
    const threshold = 1 / (2 * p * (1 - p));
    const results = [];
    border.fade(1).draw([at([Math.min(MOST, threshold), 0]), at([Math.min(MOST, threshold), 1])]);
    const show = () => {
      const points = ['still', 'spread'].map(name => results.map((one, i) => at([i + 1, one[name]])));
      if (results.length > 1) lines.forEach((line, i) => line.fade(1).draw(points[i]));
    };
    const next = K => {
      if (ask !== asked) return;
      if (K > MOST) {
        said.textContent = it`${whole(NETWORKS)} reti di cento lampade per ogni valore, nelle quali la risposta «accesa» ha frequenza ${percent(p, 0)}. Secondo il calcolo la soglia si trova a ${number(threshold, 1)} lampade osservate.`;
        return;
      }
      for (const now of crowd({ K, lit: p }, NETWORKS)) results[K - 1] = now;
      show();
      said.textContent = it`Reti con ${whole(K)} lampade osservate…`;
      setTimeout(() => next(K + 1), 0);
    };
    next(1);
  }
  return el(
    'section',
    { class: 'crowd' },
    el('h2', {}, it`Molte reti`),
    el(
      'p',
      {},
      it`Una rete sola può essere fortunata. Per sapere che cosa sia ordinario se ne costruiscono molte a caso, si lascia che si calmino, e in ciascuna si inverte una lampada.`,
    ),
    el('div', { class: 'tools' }, button(it`Costruisci ${whole(NETWORKS * MOST)} reti`, begin)),
    el('div', { class: 'stage', tabindex: '0' }, scene.frame()),
    said,
  );
}
