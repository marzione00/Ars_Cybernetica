// How many old enemies a bacterium should keep on file: a long list recognises more of them, and each entry finds fewer
// hands ready to use it.
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { along, inTurn, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const KINDS = 40; // enemies around
const CHANGE = 0.04; // the share of entries made useless between one entry and the next
const HANDS = 50; // the length at which half of the entries find a protein that carries them
/** The probability that an enemy is in a list of a certain length. */
export const known = length => 1 - Math.exp(-(1 - (1 - CHANGE) ** length) / (CHANGE * KINDS));
/** The probability that the right entry has been given to a protein in time. */
export const ready = length => HANDS / (HANDS + length);
export const stopped = length => known(length) * ready(length);
/** The length that stops the most enemies. */
export const BEST = Array.from({ length: 200 }, (_, i) => i + 1).reduce((a, b) =>
  stopped(b) > stopped(a) ? b : a,
);

export function figure() {
  const scene = new Sheet(
    it`Quota dei nemici riconosciuti, prontezza della risposta e nemici fermati, secondo la lunghezza dell’archivio: la prima sale e si appiattisce, la seconda scende, la terza ha un massimo intorno a ${whole(BEST)} voci`,
  );
  const at = plot(
    scene,
    { x: [0, 160, it`voci nell’archivio`], y: [0, 1, it`quota`] },
    {
      x: [0, 40, 80, 120, 160].map(v => [v, whole(v)]),
      y: [0, 0.25, 0.5, 0.75, 1].map(v => [v, percent(v, 0)]),
    },
  );
  const lines = [
    [known, 'blue'],
    [ready, 'amber'],
    [stopped, 'green'],
  ].map(([f, colour]) => scene.wire(along(0, 160, f).map(at), `curve ${colour}`));
  const top = scene.ring(at([BEST, stopped(BEST)]), 8, 'green lit');
  scene.key(
    [0, 330],
    [
      ['blue', it`nemici presenti nell’archivio`],
      ['amber', it`voci pronte in tempo`],
      ['green', it`nemici fermati`],
    ],
  );
  const steps = [
    it`Ogni voce in più aiuta meno della precedente. Le più antiche descrivono nemici che nel frattempo sono cambiati, e con ${whole(160)} voci se ne riconosce ancora meno della metà.`,
    it`Le proteine che portano in giro le voci sono in numero limitato. Quanto più l’archivio è lungo, tanto più a lungo la voce giusta aspetta il proprio turno.`,
    it`Il prodotto delle due quote ha un massimo a ${whole(BEST)} voci, e vale ${number(stopped(BEST), 2)}. Oltre quel punto ricordare di più difende di meno.`,
  ];
  const draw = inTurn(lines);
  const show = (k, t) => {
    draw(k, t);
    top.fade(k === 2 ? t : 0);
  };
  return { scene, steps, show };
}
