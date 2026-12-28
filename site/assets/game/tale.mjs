// The words that the scenarios have in common: their goals and levels, the signs of a turn, what a species may acquire, the
// moments that are announced, and how a match ends. What each one tells is in history.mjs.
import { it } from '../common/i18n.mjs';
import { number, whole } from '../common/numbers.mjs';
import { HISTORY } from './history.mjs';
import { PEOPLE } from './words.mjs';

const nameOf = species => PEOPLE[species].name;
const reader = ({ person }) => nameOf(person);
/** Each goal: its name, what it asks, given the laws and its measures, and what is said when only the others have been
 *  reached. */
export const GOAL_WORDS = {
  alive: { label: it`Isola viva`, about: () => it`la temperatura resta fra zero e quaranta gradi` },
  first: {
    label: it`Prima fra tutte`,
    about: law => it`nessuna specie ha più punti di ${reader(law)}`,
    missed: law => it`L’isola è abitabile, e un’altra specie ne ha tratto più vantaggio di ${reader(law)}.`,
  },
  all: {
    label: it`Nessuno escluso`,
    about: () => it`tutte le specie sono ancora sull’isola`,
    missed: () => it`L’isola è abitabile, e ha perduto per sempre qualcuno dei suoi abitanti.`,
  },
  many: {
    label: it`Popolo numeroso`,
    about: (law, least) => it`almeno ${whole(least)} colonie di ${reader(law)}`,
    missed: law => it`${reader(law)} è sopravvissuta con poche colonie, e il suo futuro è incerto.`,
  },
  lands: {
    label: it`Terre abitate`,
    about: (law, least) => it`almeno ${whole(least)} territori di ${reader(law)} e di chi si è fuso con lei`,
    missed: law => it`L’isola è abitabile, e ${reader(law)} ne occupa ancora poco.`,
  },
  merged: {
    label: it`Due in una`,
    about: (law, other) => it`${reader(law)} si è fusa con ${nameOf(other)}`,
    missed: (law, other) =>
      it`${reader(law)} e ${nameOf(other)} sono rimaste separate, e l’ossigeno continua a dividerle.`,
  },
  air: {
    label: it`Aria nuova`,
    about: (law, least) => it`l’ossigeno arriva almeno a ${number(least, 0)}`,
    missed: () =>
      it`L’isola è abitabile, ma il ferro e il metano hanno consumato quasi tutto l’ossigeno. L’aria nuova dovrà attendere.`,
  },
  carbon: {
    label: it`Aria leggera`,
    about: (law, most) => it`il carbonio non supera ${number(most, 0)}`,
    missed: () => it`L’isola è abitabile, e la sua aria contiene ancora troppo carbonio.`,
  },
  warm: {
    label: it`Tepore`,
    about: (law, least) => it`la temperatura è almeno di ${number(least, 0)} gradi`,
    missed: () => it`L’isola non è gelata, e resta troppo fredda per chi verrà dopo.`,
  },
  cool: {
    label: it`Frescura`,
    about: (law, most) => it`la temperatura non supera ${number(most, 0)} gradi`,
    missed: () => it`L’isola resiste, e il calore è ormai vicino al limite.`,
  },
  mild: {
    label: it`Clima mite`,
    about: (law, least, most) => it`la temperatura è fra ${number(least, 0)} e ${number(most, 0)} gradi`,
    missed: () => it`L’isola è abitabile, e il suo clima è ancora lontano dall’equilibrio.`,
  },
  clear: {
    label: it`Senza ghiaccio`,
    about: () => it`l’isola è libera dal ghiaccio`,
    missed: () => it`L’isola è viva sotto il ghiaccio, che continua a riflettere la luce.`,
  },
};
export const LEVEL_NAMES = { clement: it`clemente`, uncertain: it`incerta`, harsh: it`aspra` };
const CHARACTERS = { selfish: it`egoista`, prudent: it`prudente`, envious: it`invidiosa` };
/** How the neighbours of the reader play. */
export function neighbours({ present, person, players, skill }) {
  const list = present
    .filter(species => species !== person)
    .map(species => `${nameOf(species)} ${CHARACTERS[players[species]]}`)
    .join(', ');
  return skill === 'farsighted' ? it`${list}. Guardano lontano.` : `${list}.`;
}
/** The signs of a turn: what the volcano and the sky will do when it ends. */
export const SIGN_WORDS = {
  quiet: { label: it`Quiete`, about: it`il Tifone tace` },
  gas: { label: it`Gas`, about: it`il Tifone scalderà l’aria` },
  ash: { label: it`Cenere`, about: it`l’aria si oscurerà` },
  upwelling: { label: it`Ferro`, about: it`dal fondo salirà altro ferro` },
  tide: { label: it`Marea`, about: it`il territorio viola diverrà laguna` },
  lava: { label: it`Lava`, about: it`una colata coprirà il territorio viola` },
  impact: { label: it`Asteroide`, about: it`cadrà sul territorio viola` },
};
/** What a species may acquire, and the talents with which it begins. */
export const TRAIT_WORDS = {
  catalase: { label: it`Catalasi`, about: it`l’ossigeno non la avvelena` },
  pigment: { label: it`Pigmento`, about: it`sopporta il freddo` },
  thrift: { label: it`Parsimonia`, about: it`le basta poco cibo` },
  biofilm: { label: it`Pellicola`, about: it`i virus non la trovano` },
  flagellum: { label: it`Flagello`, about: it`si diffonde anche due territori più in là` },
  anchor: { label: it`Ancora`, about: it`nessuno può prenderne il posto` },
  division: { label: it`Scissione`, about: it`nasce una colonia anche dove vive meno bene` },
  builder: { label: it`Scogliera`, about: it`il primo territorio in cui si diffonde diventa il suo terreno` },
  bloom: { label: it`Fioritura`, about: it`fonda tre colonie invece di due` },
  roaming: { label: it`Migrazione`, about: it`si diffonde anche due territori più in là` },
  spores: { label: it`Spore`, about: it`l’ultima colonia di un fango sopravvive` },
  mat: { label: it`Tappeto`, about: it`vive bene su ogni terreno` },
  roots: { label: it`Radici`, about: it`dove trasforma il terreno nasce una colonia` },
  drift: { label: it`Deriva`, about: it`si diffonde ovunque sull’isola` },
};
/** The moments that are announced over the island: a title, and a line. */
export const MOMENT_WORDS = {
  iron: () => [it`Il ferro è finito`, it`L’ossigeno resta nell’aria, e il metano comincia a bruciare.`],
  air: () => [it`L’aria è nuova`, it`C’è ossigeno abbastanza per chi lo respira.`],
  ice: () => [it`Il ghiaccio avanza`, it`Riflette la luce, e l’isola si raffredda da sé.`],
  thaw: () => [it`Il ghiaccio si ritira`, it`L’isola torna ad assorbire la luce.`],
  cold: () => [it`L’isola si copre di ghiaccio`, it`Sotto zero gradi perdono tutti.`],
  hot: () => [it`L’isola brucia`, it`Oltre quaranta gradi perdono tutti.`],
  gone: ({ species }) => [it`${nameOf(species)} non c’è più`, it`L’aria perde ciò che lasciava.`],
};
const ENDS = {
  lost: law => it`${reader(law)} si è estinta, e l’isola prosegue senza di lei.`,
  frozen: () =>
    it`Nessuno ha più scaldato l’aria. Il ghiaccio ha riflesso la luce ed è avanzato fino al mare.`,
  burnt: () =>
    it`Il calore si è accumulato più rapidamente di quanto l’isola potesse disperderlo, e ha superato ciò che la vita sopporta.`,
};
/** The verdict, by how many goals have been reached. */
export const verdict = ({ law }, won) =>
  [it`L’isola non ha retto`, it`L’isola respira ancora`, it`Un’isola quasi compiuta`][won.length] ??
  HISTORY[law.id].triumph;
/** How it went, by the way the match ended and the first goal that is missing. */
export function epilogue({ over, law }, won) {
  const { ends, won: told } = HISTORY[law.id];
  if (over !== 'lasted') return ends?.[over] ?? ENDS[over](law);
  const missing = law.goals.find(([name]) => !won.includes(name));
  return missing ? GOAL_WORDS[missing[0]].missed(law, ...missing.slice(1)) : told;
}
