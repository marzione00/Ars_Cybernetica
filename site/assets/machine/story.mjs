// A step in words: what the instruction does and what it gives with these numbers.
import { it } from '../common/i18n.mjs';
import { number, percent, whole } from '../common/numbers.mjs';
import { lasting } from '../system/communities.mjs';
import { degree } from '../system/network.mjs';
import {
  Archipelago,
  Flocks,
  Garden,
  Lamps,
  Network,
  Office,
  Orders,
  Outbreak,
  Pursuit,
  Race,
  Search,
  Settling,
  Species,
  Strings,
  Traffic,
  Watch,
  Webs,
  Worlds,
} from '../system/values.mjs';
import { figure } from './results.mjs';

function setOf(name, { items, length, tries, asked }) {
  if (tries === undefined && items.length === 1) return it`${name} contiene una stringa di ${length} bit.`;
  if (tries === undefined) return it`${name} contiene ${whole(items.length)} stringhe di ${length} bit.`;
  const told = it`Sono stati generati ${whole(tries)} candidati: ${whole(tries - items.length)} sono stati eliminati perché riconoscevano una stringa del proprio, e ${whole(items.length)} formano ${name}.`;
  return items.length < asked
    ? told + it` La ricerca si è interrotta prima di raggiungere i ${whole(asked)} rilevatori richiesti.`
    : told;
}
function comparison({ detectors, found, threshold, rule }) {
  const known = found.filter(({ hits }) => hits).length;
  const how =
    rule === 'contiguous'
      ? it`almeno ${threshold} bit contigui uguali`
      : it`almeno ${threshold} bit uguali in qualunque posizione`;
  return it`Il confronto di ${whole(detectors.items.length)} rilevatori con ${whole(found.length)} stringhe richiede ${how}: ne sono riconosciute ${whole(known)}, cioè ${percent(known / (found.length || 1))}.`;
}
function networkOf(name, network) {
  const { size, links, shielded } = network;
  const told = it`${name} è una rete di ${whole(size)} macchine con ${whole(links.length)} collegamenti, in media ${number(degree(network), 2)} per macchina.`;
  return shielded.size ? told + it` Le macchine protette sono ${whole(shielded.size)}.` : told;
}
const courseOf = (name, course) =>
  it`${name} è il corso della scheda: le macchine colpite sono state ${whole(course.amount)} su ${whole(course.network.size)}, e l’ultima è stata ripulita dopo ${number(course.end, 1)} giorni.`;
function officeOf(name, { rules: { n, r, trial, life, threshold, places } }) {
  const told = [
    it`${name} è un ufficio di ${whole(n)} rilevatori: riconoscono ${r} posizioni contigue uguali, restano in prova ${whole(trial)} giorni e in servizio ${number(life, 1)} in media.`,
  ];
  if (threshold > 1)
    told.push(it`Per dare l’allarme occorrono ${whole(threshold)} copie nello stesso giorno.`);
  if (places) told.push(it`I posti per la memoria sono ${whole(places)}.`);
  return told.join(' ');
}
function trafficOf(name, { passing: { own, copies, renewal, visits } }) {
  const told = [
    it`${name} è il passaggio di ${whole(own.length)} schede dell’isola, ciascuna in ${number(copies, 2)} copie al giorno in media.`,
  ];
  if (renewal) told.push(it`Quota sostituita ogni giorno: ${percent(renewal, 2)}.`);
  const rate = visits.reduce((sum, one) => sum + one.rate, 0);
  if (rate) told.push(it`Le schede estranee sono ${number(rate, 2)} al giorno.`);
  return told.join(' ');
}
const watchOf = (name, watch) =>
  it`${name} è il servizio dell’ufficio per ${whole(watch.days)} giorni: delle ${whole(watch.visits.length)} schede estranee arrivate ne sono state scoperte ${whole(watch.amount)}, e i falsi allarmi sono stati ${whole(watch.alarms.filter(({ own }) => own).length)}.`;
const speciesOf = (name, { count, traits, links }) =>
  it`${name} è un gruppo di specie: ${whole(count)}, con ${whole(traits)} caratteri ciascuna e ${whole(links)} legami per carattere.`;
function raceOf(name, { amount, generations, moves, stopped }) {
  const told = it`${name} è la corsa di ${whole(amount)} specie per ${whole(generations)} generazioni, con ${whole(moves.length)} cambiamenti.`;
  return stopped === null
    ? told + it` Alla fine è ancora in corso.`
    : told + it` Si è fermata alla generazione ${whole(stopped)}.`;
}
const searchOf = (name, { amount, hours, jumps }) =>
  it`${name} è il corso di un omeostato di ${whole(amount)} unità per ${whole(hours)} ore: i collegamenti sono stati cambiati ${whole(jumps.length)} volte.`;
function lampsOf(name, { amount, rows, cycle, entered }) {
  const told = it`${name} è il corso di ${whole(amount)} lampade per ${whole(rows.length - 1)} rintocchi.`;
  return cycle === null
    ? told + it` La figura non si è ancora ripetuta.`
    : told + it` Dal rintocco ${whole(entered)} la figura si ripete ogni ${whole(cycle)}.`;
}
const worldsOf = (name, { amount, lived }) =>
  it`${name} è la storia di ${whole(amount)} pianeti per tre miliardi di anni: ne sono rimasti abitabili ${whole(lived.filter(Boolean).length)}.`;
function gardenOf(name, { amount, n, frames, cycle, entered }) {
  const told = it`${name} è il corso di un reticolo di ${whole(n * n)} posti per ${whole(frames.length - 1)} generazioni: alla fine gli occupati sono ${whole(amount)}.`;
  return cycle === null
    ? told + it` La figura non si è ancora ripetuta.`
    : told + it` Dalla generazione ${whole(entered)} la figura si ripete ogni ${whole(cycle)}.`;
}
const flocksOf = (name, { amount, courses }) =>
  it`${name} è la storia di ${whole(amount)} branchi per cento anni: ne sono scomparsi ${whole(courses.filter(course => !course.at(-1)).length)}.`;
const archipelagoOf = (name, { amount, years, barren }) =>
  it`${name} è un arcipelago seguito per ${whole(years.length - 1)} anni: gli isolotti sono ${whole(amount)}, quelli perduti ${whole(barren.filter(Boolean).length)}, e alla fine ne sono abitati ${whole(years.at(-1).filter(Boolean).length)}.`;
const pursuitOf = (name, value) =>
  it`${name} è un inseguimento su ${whole(value.amount)} posti: i predatori sono rimasti per ${whole(lasting(value))} settimane su ${whole(value.weeks.length - 1)}.`;
const websOf = (name, { amount, size, all }) =>
  it`${name} è un gruppo di ${whole(amount)} comunità di ${whole(size)} specie: quelle stabili sono ${whole(all.filter(one => one.steady).length)}.`;
const settlingOf = (name, { amount, years }) =>
  it`${name} è un’isola vuota davanti a una costa con ${whole(amount)} specie, seguita per ${whole(years.length - 1)} anni: alla fine ve ne sono ${whole(years.at(-1).filter(Boolean).length)}.`;
const ordersOf = (name, { amount, size, ends }) =>
  it`${name} è un gruppo di ${whole(amount)} isole uguali che hanno ricevuto ${whole(size)} specie in ordini diversi: le comunità finali sono ${whole(ends.length)}.`;
const TOLD = [
  [Strings, setOf],
  [Network, networkOf],
  [Outbreak, courseOf],
  [Office, officeOf],
  [Traffic, trafficOf],
  [Watch, watchOf],
  [Species, speciesOf],
  [Race, raceOf],
  [Search, searchOf],
  [Lamps, lampsOf],
  [Worlds, worldsOf],
  [Garden, gardenOf],
  [Flocks, flocksOf],
  [Archipelago, archipelagoOf],
  [Pursuit, pursuitOf],
  [Webs, websOf],
  [Settling, settlingOf],
  [Orders, ordersOf],
];
/** What an instruction has put under a name. */
function made(name, value) {
  const tell = TOLD.find(([kind]) => value instanceof kind)?.[1];
  return tell ? tell(name, value) : it`${name} vale ${figure(value)}.`;
}
export function story(step, { result, program }) {
  const { item } = step;
  if (step.kind === 'start') return it`Il programma è letto e nessuna istruzione è ancora stata eseguita.`;
  if (step.kind === 'time') {
    const [a, b] = [result.frames[step.before], result.frames[step.frame]];
    const list = result.names
      .slice(0, 4)
      .map(name => it`${name} passa da ${number(a.values.get(name), 3)} a ${number(b.values.get(name), 3)}`);
    return it`Fra t = ${number(a.t, 2)} e t = ${number(b.t, 2)} ` + list.join(', ') + '.';
  }
  const test = result.tests.findLast(one => one.item === item);
  const told = test ? comparison(test) + ' ' : '';
  if (item.kind === 'state')
    return it`${item.name} ha inizio dal valore ${figure(result.frames[0].values.get(item.name))}.`;
  if (item.kind === 'let') {
    const value = result.values.get(item.name);
    return (typeof value === 'object' ? '' : told) + made(item.name, value);
  }
  const place = program.items.filter(one => one.kind === 'show').indexOf(item);
  const { label, value } = result.shown[place];
  return told + it`Valore mostrato, «${label}»: ${figure(value)}.`;
}
