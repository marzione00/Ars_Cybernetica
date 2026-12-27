// The life of a detector, according to Hofmeyr and Forrest: the trial, the service, the alarm, and the three ways out.
import { it } from '../../common/i18n.mjs';
import { mixPoint } from '../engine/space.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [W, H] = [118, 46];
const PLACES = {
  made: [0, 60],
  trial: [170, 60],
  duty: [340, 60],
  alarm: [510, 60],
  memory: [510, 200],
  gone: [255, 200],
};
const LINKS = [
  ['made', 'trial'],
  ['trial', 'duty'],
  ['duty', 'alarm'],
  ['alarm', 'memory'],
  ['trial', 'gone'],
  ['duty', 'gone'],
  ['alarm', 'gone'],
];
/** Where the detector stands at each moment, and from where it has come. */
const ROAD = [
  [null, 'made'],
  ['made', 'trial'],
  ['trial', 'gone'],
  ['trial', 'duty'],
  ['duty', 'gone'],
  ['duty', 'alarm'],
  ['alarm', 'gone'],
  ['alarm', 'memory'],
];
const COLOURS = { made: '', trial: 'blue', duty: 'teal', alarm: 'red', memory: 'amber', gone: 'board' };
const middle = name => PLACES[name].map((v, i) => v + [W, H][i] / 2);

/** The two ends of an arrow, on the edges of the boxes that it joins. */
function ends(a, b) {
  const [from, to] = [middle(a), middle(b)];
  if (from[1] === to[1])
    return [
      [from[0] + W / 2 + 4, from[1]],
      [to[0] - W / 2 - 4, to[1]],
    ];
  if (from[0] === to[0])
    return [
      [from[0], from[1] + H / 2 + 4],
      [to[0], to[1] - H / 2 - 4],
    ];
  const lean = Math.max(-40, Math.min(40, (from[0] - to[0]) / 4));
  return [
    [from[0], from[1] + H / 2 + 4],
    [to[0] + lean, to[1] - H / 2 - 4],
  ];
}
export function figure() {
  const scene = new Sheet(
    it`Il ciclo di un rilevatore: fabbricato a caso, messo in prova, in servizio, in allarme, conservato come memoria oppure sostituito`,
  );
  const names = {
    made: it`perforato`,
    trial: it`in prova`,
    duty: it`in servizio`,
    alarm: it`allarme`,
    memory: it`memoria`,
    gone: it`sostituito`,
  };
  const arrows = LINKS.map(([a, b]) => ({ a, b, part: scene.arrow(...ends(a, b)) }));
  const boxes = Object.entries(PLACES).map(([name, place]) => ({
    name,
    part: scene.cell(place, [W, H], names[name], ''),
  }));
  const token = scene.ring(middle('made'), 9, 'amber lit');
  scene.room([0, 30], [628, 262]);
  const steps = [
    it`Un rilevatore viene perforato a caso, senza alcuna informazione su ciò che dovrà cercare.`,
    it`Per alcuni giorni resta in prova. Osserva le schede che passano, e le sue segnalazioni non vengono ascoltate.`,
    it`Se in quei giorni riconosce una scheda, si suppone che questa appartenga all’isola, e il rilevatore viene sostituito.`,
    it`Se non ha riconosciuto nulla, entra in servizio.`,
    it`Dopo un tempo che dipende dal caso viene sostituito comunque, anche quando non ha commesso errori.`,
    it`Durante il servizio può riconoscere una scheda più volte in breve tempo. Dà allora l’allarme, e qualcuno va a verificare.`,
    it`Se la verifica non conferma, l’allarme era falso, e il rilevatore viene sostituito.`,
    it`Se la scheda era davvero estranea, il rilevatore che l’ha riconosciuta meglio diventa memoria. Non viene più sostituito, e d’ora in poi gli basterà una sola copia.`,
  ];
  const show = (k, t) => {
    const [from, to] = ROAD[k];
    token.shift(
      mixPoint(middle(from ?? to), middle(to), t).map((v, i) => v - middle('made')[i] + (i ? 34 : 0)),
    );
    for (const { a, b, part } of arrows) part.fade(a === from && b === to ? 1 : 0.35);
    for (const { name, part } of boxes) part.colour(name === to ? COLOURS[name] : '');
  };
  return { scene, steps, show };
}
