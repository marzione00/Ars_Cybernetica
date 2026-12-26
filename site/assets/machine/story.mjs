// A step in words: what the instruction does and what it gives with these numbers.
import { it } from '../common/i18n.mjs';
import { number, percent, whole } from '../common/numbers.mjs';
import { degree } from '../system/network.mjs';
import { Network, Outbreak, Strings } from '../system/values.mjs';
import { figure } from './results.mjs';

function setOf(name, { items, length, tries, asked }) {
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
/** What an instruction has put under a name. */
function made(name, value) {
  if (value instanceof Strings) return setOf(name, value);
  if (value instanceof Network) return networkOf(name, value);
  if (value instanceof Outbreak) return courseOf(name, value);
  return it`${name} vale ${figure(value)}.`;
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
