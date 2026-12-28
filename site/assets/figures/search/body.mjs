// The heat that a body must make or lose to stay at thirty-seven degrees, against the temperature of the air:
// a declared model of a man without clothes, with four answers that enter one after the other.
import { it } from '../../common/i18n.mjs';
import { number, whole } from '../../common/numbers.mjs';
import { along, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';

const BLOOD = 37; // degrees
const REST = 100; // watts made at rest
const SHIVERING = 400; // watts made while shivering, at most
const SWEATING = 600; // watts carried away by sweat, at most
const [CLOSED, OPEN] = [10, 30]; // watts that the skin lets through for each degree, with narrow and with wide vessels
/** The temperatures of the air at which each answer reaches its end. */
export const ENDS = {
  shivering: BLOOD - SHIVERING / CLOSED,
  closed: BLOOD - REST / CLOSED,
  open: BLOOD - REST / OPEN,
  sweating: BLOOD + (SWEATING - REST) / OPEN,
};
/** Watts to be made, and watts to be lost with sweat, in air of a certain temperature. */
export const made = air => Math.min(SHIVERING, Math.max(REST, CLOSED * (BLOOD - air)));
export const lost = air => Math.min(SWEATING, Math.max(0, REST - OPEN * (BLOOD - air)));

export function figure() {
  const scene = new Sheet(
    it`Il calore che un corpo deve produrre e quello che deve perdere sudando secondo la temperatura dell’aria: fra ${whole(ENDS.closed)} e ${whole(ENDS.open)} gradi bastano i vasi della pelle, al di sotto cresce il primo, al di sopra il secondo`,
  );
  const at = plot(
    scene,
    { x: [-20, 70, it`temperatura dell’aria, in gradi`], y: [0, 700, it`watt`] },
    {
      x: [-20, 0, 20, 40, 60].map(v => [v, whole(v)]),
      y: [0, 200, 400, 600].map(v => [v, whole(v)]),
    },
  );
  const zone = scene.tile(
    [
      [ENDS.closed, 0],
      [ENDS.open, 0],
      [ENDS.open, 700],
      [ENDS.closed, 700],
    ].map(at),
    'teal',
  );
  const rest = scene.wire([at([ENDS.closed, REST]), at([ENDS.open, REST])], 'curve red');
  const cold = scene.wire(along(ENDS.closed, ENDS.shivering, made, 40).map(at), 'curve red');
  const warm = scene.wire(along(ENDS.open, ENDS.sweating, lost, 40).map(at), 'curve blue');
  const beyond = [
    scene.wire([at([ENDS.shivering, 0]), at([ENDS.shivering, 700])], 'track dashed'),
    scene.wire([at([ENDS.sweating, 0]), at([ENDS.sweating, 700])], 'track dashed'),
  ];
  scene.key(
    [0, 330],
    [
      ['red', it`calore prodotto`],
      ['blue', it`calore portato via dal sudore`],
      ['teal', it`bastano i vasi della pelle`],
    ],
  );
  const steps = [
    it`Fra ${number(ENDS.closed, 0)} e ${number(ENDS.open, 1)} gradi il corpo regola soltanto il sangue che arriva alla pelle. Produce sempre gli stessi ${whole(REST)} watt, e l’operazione non costa quasi nulla.`,
    it`Con l’aria più fredda i vasi sono già chiusi, e il calore va prodotto. Il brivido arriva a ${whole(SHIVERING)} watt, che bastano fino a ${whole(ENDS.shivering)} gradi.`,
    it`Con l’aria più calda i vasi sono già aperti, e il calore va portato via con l’acqua. Se l’aria è asciutta il sudore basta fino a ${whole(ENDS.sweating)} gradi.`,
    it`Oltre le due linee tratteggiate ogni risposta è già al massimo. Il sangue segue l’aria, e nessuna precisione del regolatore può impedirlo.`,
  ];
  const show = (k, t) => {
    zone.fade(k ? 0.35 : 0.35 + 0.4 * t);
    rest.reveal(k ? 1 : t);
    cold.fade(k >= 1 ? 1 : 0).reveal(k === 1 ? t : 1);
    warm.fade(k >= 2 ? 1 : 0).reveal(k === 2 ? t : 1);
    for (const line of beyond) line.fade(k === 3 ? t : 0);
  };
  return { scene, steps, show };
}
