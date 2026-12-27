// The names of the game, and what each of them means.
import { it } from '../common/i18n.mjs';

/** In the order of SPECIES. The proper names are the same in the two languages. */
export const PEOPLE = [
  {
    name: 'Viridia',
    trade: it`alga verde: prende il carbonio, lascia ossigeno`,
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
    effect: it`scalda molto`,
  },
  {
    name: 'Messoria',
    trade: it`microbo delle pietre: consuma il metano, lascia carbonio`,
    effect: it`raffredda`,
  },
];
export const GAS_NAMES = { carbon: it`carbonio`, oxygen: it`ossigeno`, methane: it`metano` };
export const GROUND_NAMES = {
  water: it`acqua`,
  meadow: it`prato`,
  mud: it`fango`,
  stone: it`pietra`,
};
export const ACTIONS = {
  spread: {
    label: it`Diffondersi`,
    about: it`Occupa uno o due posti liberi vicini ai propri.`,
    done: name => it`${name} si diffonde.`,
    choose: 2,
  },
  contend: {
    label: it`Contendere`,
    about: it`Prende un posto vicino a chi vi si trova peggio.`,
    done: name => it`${name} caccia un’altra specie da un posto.`,
    choose: 1,
  },
  join: {
    label: it`Convivere`,
    about: it`Entra in un posto di chi produce il suo nutrimento, o se ne nutre. Restano entrambi, e vivono meglio.`,
    done: name => it`${name} entra in casa di un’altra specie, e vi resta.`,
    choose: 1,
  },
  adapt: {
    label: it`Adattarsi`,
    about: it`Sposta di quattro gradi al più la temperatura preferita verso quella presente.`,
    done: name => it`${name} si adatta alla temperatura presente.`,
    choose: 0,
  },
  rest: {
    label: it`Moderarsi`,
    about: it`Per questo turno trasforma meno della metà del gas consueto.`,
    done: name => it`${name} si modera.`,
    choose: 0,
  },
};
export const ERUPTIONS = {
  gas: it`Il Tifone emette gas, e l’aria si scalda.`,
  ash: it`La cenere del Tifone copre il Sole per un turno.`,
};
export const ENDINGS = {
  lasted: it`Dopo quattordici turni l’isola è ancora abitabile.`,
  frozen: it`L’isola è gelata, e hanno perduto tutti.`,
  burnt: it`L’isola è troppo calda per chiunque, e hanno perduto tutti.`,
};
