// The names of the game, and what is said of each thing.
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';

/** In the order of SPECIES. The proper names are the same in the two languages. */
export const PEOPLE = [
  {
    name: 'Viridia',
    trade: it`alga delle lagune: prende il carbonio, lascia ossigeno`,
    effect: it`raffredda`,
  },
  {
    name: 'Anhela',
    trade: it`verme dei prati: respira l’ossigeno, lascia carbonio`,
    effect: it`scalda`,
  },
  {
    name: 'Fermenta',
    trade: it`microbo del fango: prende il carbonio, lascia metano`,
    effect: it`scalda`,
  },
  {
    name: 'Messoria',
    trade: it`microbo delle pietre: consuma il metano, lascia carbonio`,
    effect: it`raffredda`,
  },
  {
    name: 'Textoria',
    trade: it`tessitrice delle pietre: le scioglie con il carbonio, lascia sali`,
    effect: it`raffredda`,
  },
  {
    name: 'Nubilia',
    trade: it`medusa dell’aria: prende i sali, lascia nubi`,
    effect: it`raffredda, se le nubi contano`,
  },
];
export const GAS_NAMES = {
  carbon: it`carbonio`,
  oxygen: it`ossigeno`,
  methane: it`metano`,
  salts: it`sali`,
  clouds: it`nubi`,
  iron: it`ferro`,
};
export const GROUND_NAMES = {
  water: it`Laguna`,
  meadow: it`Prato`,
  mud: it`Fango`,
  stone: it`Pietre`,
  volcano: it`Il Tifone`,
};
export const PLAYER_NAMES = {
  person: it`una persona`,
  selfish: it`egoista`,
  prudent: it`prudente`,
  envious: it`invidioso`,
};
export const SKILL_NAMES = {
  careless: it`distratti`,
  keen: it`attenti`,
  farsighted: it`lungimiranti`,
};
const nameOf = species => PEOPLE[species].name;

/** The actions in the order of the track: their name, what they do, what the reader is asked, what is told afterwards. */
export const ACTION_WORDS = {
  rest: {
    label: it`Moderarsi`,
    about: it`per un turno mangia un terzo, e resta com’è`,
    done: species => it`${nameOf(species)} si modera.`,
  },
  adapt: {
    label: it`Adattarsi`,
    about: it`sposta di tre gradi il calore che preferisce`,
    ask: it`Verso quale temperatura si adatta?`,
    done: (species, to, match) =>
      it`${nameOf(species)} si adatta, e ora preferisce ${number(match.best[species], 0)}°.`,
  },
  join: {
    label: it`Fondersi`,
    about: it`con chi scambia qualcosa, per sempre`,
    ask: it`Con quale specie si fonde?`,
    none: it`Nessuna specie con cui scambiare qualcosa abita negli stessi territori.`,
    done: (species, to) =>
      it`${nameOf(species)} e ${nameOf(to)} si fondono. Da ora ciascuna vive bene anche sul terreno dell’altra.`,
  },
  till: {
    label: it`Trasformare`,
    about: it`rende proprio il terreno di un territorio`,
    ask: it`Si tocchi il territorio da trasformare.`,
    none: it`Tutti i suoi territori hanno già il terreno che preferisce.`,
    done: species => it`${nameOf(species)} trasforma il terreno che abita.`,
  },
  contend: {
    label: it`Contendere`,
    about: it`prende il posto di chi vive peggio in un suo territorio`,
    ask: it`Si tocchi il territorio da contendere.`,
    none: it`Nei suoi territori nessuno vive peggio.`,
    done: species => it`${nameOf(species)} prende il posto di un’altra colonia.`,
  },
  spread: {
    label: it`Diffondersi`,
    about: it`nuove colonie, qui o nei territori vicini`,
    ask: it`Si tocchino i territori delle nuove colonie, anche più volte lo stesso.`,
    none: it`Non c’è più posto, né qui né accanto.`,
    done: (species, to) =>
      to.length === 1
        ? it`${nameOf(species)} fonda una colonia.`
        : it`${nameOf(species)} fonda ${whole(to.length)} colonie.`,
  },
};
export const lostAction = (species, action) =>
  it`${nameOf(species)} rinuncia a «${ACTION_WORDS[action].label}».`;
export const ERUPTIONS = {
  gas: it`Il Tifone emette gas, e l’aria si scalda.`,
  ash: it`La cenere del Tifone copre il Sole per un turno.`,
  upwelling: it`Dal fondo del mare sale altro ferro, che trattiene ossigeno.`,
  tide: it`La marea sommerge un territorio, che diventa laguna.`,
  lava: it`Una colata di lava copre un territorio, scalda l’aria e ne toglie ossigeno.`,
  impact: it`Un asteroide distrugge un territorio, e la polvere copre il Sole.`,
};
export const epidemic = ({ species }) =>
  it`Un virus dimezza la popolazione più fitta, che è di ${nameOf(species)}. Chi sopravvive lo ricorda per due turni.`;
export const ENDINGS = {
  lasted: it`Alla fine l’isola è ancora abitabile.`,
  frozen: it`L’isola è gelata, e hanno perduto tutti.`,
  burnt: it`L’isola è troppo calda per chiunque, e hanno perduto tutti.`,
  lost: it`La specie del lettore si è estinta.`,
};
/** How a species lives in a place: what will happen to it at the end of the turn. */
export const FATES = { 1: it`fiorisce`, 0: it`resiste`, [-1]: it`soffre` };
