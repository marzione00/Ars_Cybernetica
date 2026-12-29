// The names of who lives on the island, of what the reader can do to it, and of what is measured.
import { it } from '../common/i18n.mjs';
import { number, percent, whole } from '../common/numbers.mjs';

export const PEOPLE = {
  lichen: { name: it`Licheni`, about: it`Crescono sulla roccia nuda, e formano il primo terreno.` },
  fern: { name: it`Felci`, about: it`Richiedono mezzo centimetro di terreno.` },
  grass: {
    name: it`Erba`,
    about: it`Cresce rapidamente, nutre le capre, e quando è secca propaga il fuoco.`,
  },
  broom: { name: it`Ginestre`, about: it`Formano molto terreno, e vivono circa venticinque anni.` },
  oak: { name: it`Lecci`, about: it`Crescono lentamente e tolgono la luce alle altre piante.` },
  gull: { name: it`Gabbiani`, about: it`Nidificano presso la costa, e il guano arricchisce il terreno.` },
  goat: { name: it`Capre`, about: it`Brucano l’erba, e salgono anche sulle rupi.` },
  dog: { name: it`Cani`, about: it`Cacciano le capre, e non raggiungono le rupi.` },
  scale: { name: it`Cocciniglie`, about: it`Si nutrono dei lecci e delle ginestre, fino a ucciderli.` },
  ladybird: { name: it`Coccinelle`, about: it`Si nutrono delle cocciniglie.` },
  alga: {
    name: it`Alghe e piccoli animali`,
    about: it`Undici specie che si dividono la roccia fra le maree.`,
  },
  mussel: { name: it`Cozze`, about: it`Crescono sopra ogni altra specie della roccia.` },
  star: { name: it`Stelle marine`, about: it`Si nutrono delle cozze, dove la marea le raggiunge.` },
};
/** What is counted beside the species. */
export const COUNTS = {
  onRock: it`Specie sulla roccia`,
  insects: it`Specie di insetti e ragni`,
};
const NUMBERED = new Set(['goat', 'dog', 'gull', 'star', 'onRock', 'insects']);
/** A quantity as it is written: how many, or which part of the places. */
export const amount = (name, value) =>
  NUMBERED.has(name) ? whole(value) : percent(value, value < 0.1 ? 1 : 0);
export const SEASONS = [it`inverno`, it`primavera`, it`estate`, it`autunno`];
export const metres = value => it`${number(value, 1)} m`;
export const kilometres = value => it`${whole(value)} km`;

/** What can befall the island: the name of the command, and what is said after it. */
export const STRIKES = {
  lava: {
    name: it`Colata di lava`,
    done: it`La lava scende dal vulcano fino al mare, e lascia roccia nuda.`,
  },
  fire: { name: it`Incendio`, done: it`Un fulmine ha colpito l’isola.` },
  storm: { name: it`Tempesta`, done: it`Il vento ha abbattuto un terzo dei lecci.` },
  spray: {
    name: it`Insetticida`,
    done: it`L’insetticida ha eliminato gli insetti, i ragni e le coccinelle. Alcune cocciniglie si sono salvate sotto il loro scudo di cera.`,
  },
};
