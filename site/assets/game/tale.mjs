// What a scenario tells: how it opens, its seals, its levels, the signs of a turn, what a species may acquire, the moments
// that are announced, and how it ends.
import { it } from '../common/i18n.mjs';
import { number } from '../common/numbers.mjs';
import { PEOPLE } from './words.mjs';

export const OPENING = {
  when: it`Due miliardi e quattrocento milioni di anni fa`,
  title: it`La Grande Ossidazione`,
  story: [
    it`Il lettore governa Viridia, un’alga che ha imparato a nutrirsi di luce e lascia ossigeno. Il mare è verde di ferro disciolto, e una foschia di metano tiene calda l’isola sotto un Sole ancora debole.`,
    it`Finché c’è ferro, il mare trattiene quell’ossigeno. Poi il metano comincerà a bruciare, e l’isola a raffreddarsi. Fermenta e Messoria non lo hanno mai incontrato, e ne saranno avvelenate.`,
  ],
  task: it`Tre sigilli, da avere alla fine del decimo turno`,
};
export const SEAL_WORDS = {
  alive: { label: it`Isola viva`, about: () => it`la temperatura resta fra zero e quaranta gradi` },
  air: {
    label: it`Aria nuova`,
    about: ({ breathable }) => it`l’ossigeno arriva almeno a ${number(breathable, 0)}`,
  },
  first: { label: it`Prima fra tutte`, about: () => it`nessuna specie ha più punti di Viridia` },
};
export const LEVEL_WORDS = {
  clement: { label: it`clemente`, about: it`poco ferro nel mare, vicini prudenti` },
  uncertain: { label: it`incerta`, about: it`Anhela egoista, Fermenta prudente, Messoria invidiosa` },
  harsh: { label: it`aspra`, about: it`molto ferro, e tre vicini invidiosi che guardano lontano` },
};
/** The signs of a turn: what the volcano and the sea will do when it ends. */
export const SIGN_WORDS = {
  quiet: { label: it`Quiete`, about: it`il Tifone tace` },
  gas: { label: it`Gas`, about: it`il Tifone scalderà l’aria` },
  ash: { label: it`Cenere`, about: it`il Tifone oscurerà il Sole` },
  upwelling: { label: it`Ferro`, about: it`dal fondo salirà altro ferro` },
  tide: { label: it`Marea`, about: it`un territorio diverrà laguna` },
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
};
/** The moments that are announced over the island: a title, and a line. */
export const MOMENT_WORDS = {
  iron: () => [it`Il ferro è finito`, it`L’ossigeno resta nell’aria, e il metano comincia a bruciare.`],
  air: () => [it`L’aria è nuova`, it`C’è ossigeno abbastanza per chi lo respira.`],
  cold: () => [it`L’isola si copre di ghiaccio`, it`Sotto zero gradi perdono tutti.`],
  hot: () => [it`L’isola brucia`, it`Oltre quaranta gradi perdono tutti.`],
  gone: ({ species }) => [it`${PEOPLE[species].name} non c’è più`, it`L’aria perde ciò che lasciava.`],
};
/** The verdict, by how many seals have been won. */
const VERDICTS = [
  it`L’isola non ha retto`,
  it`L’isola respira ancora`,
  it`Un’isola nuova, quasi compiuta`,
  it`L’età dell’ossigeno`,
];
export const verdict = seals => VERDICTS[seals.length];
/** How it went, by the way the match ended and the seal that is missing. */
export function epilogue({ over }, seals) {
  if (over === 'lost')
    return it`Viridia si è estinta, e nessuno produce più ossigeno. Il mare tornerà verde di ferro.`;
  if (over === 'frozen')
    return it`Bruciato il metano, mancava chi scaldasse l’aria. Il ghiaccio ha riflesso la luce ed è avanzato fino al mare.`;
  if (over === 'burnt')
    return it`Il carbonio si è accumulato più in fretta di quanto Viridia lo consumasse, e il calore ha superato ciò che la vita sopporta.`;
  if (!seals.includes('air'))
    return it`L’isola è abitabile, ma il ferro e il metano hanno consumato quasi tutto l’ossigeno. L’aria nuova dovrà attendere.`;
  if (!seals.includes('first'))
    return it`L’ossigeno di Viridia ha cambiato l’aria, e un’altra specie ne ha tratto più vantaggio di lei.`;
  return it`Viridia ha cambiato l’aria senza rendere inabitabile l’isola, e la sua specie è la più diffusa. Nessuno l’aveva progettato.`;
}
export const EARTH = {
  title: it`Dall’isola alla Terra`,
  story: it`Sulla Terra l’ossigeno comparve stabilmente nell’aria circa 2.400 milioni di anni fa, per opera delle alghe azzurre. Secondo Robert Kopp e i suoi colleghi la perdita del metano avrebbe potuto coprire il pianeta di ghiaccio in circa un milione di anni. Chi non sopportava l’ossigeno sopravvisse nel fango, dove vive tuttora.`,
};
